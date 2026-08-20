import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const chrome = process.env.CHROMIUM_BIN || "chromium";
const baseUrl = process.env.BASE_URL || "http://127.0.0.1:3000";
const debugPort = Number(process.env.CDP_PORT || 9333);
const caseStudyUrl = `${baseUrl}/projects/the-place-tukwila-main`;

function waitForMessage(socket, predicate, timeout = 12_000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(
      () =>
        reject(new Error("Timed out waiting for Chrome DevTools response.")),
      timeout
    );
    const listener = event => {
      const message = JSON.parse(event.data);
      if (!predicate(message)) return;
      clearTimeout(timer);
      socket.removeEventListener("message", listener);
      resolve(message);
    };
    socket.addEventListener("message", listener);
  });
}

async function request(socket, id, method, params = {}) {
  socket.send(JSON.stringify({ id, method, params }));
  const message = await waitForMessage(
    socket,
    candidate => candidate.id === id
  );
  if (message.error) throw new Error(`${method}: ${message.error.message}`);
  return message.result;
}

async function openTarget(url) {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(
        `http://127.0.0.1:${debugPort}/json/new?${encodeURIComponent(url)}`,
        { method: "PUT" }
      );
      if (response.ok) return response.json();
    } catch {
      // Chromium is still starting.
    }
    await delay(250);
  }
  throw new Error("Chromium DevTools endpoint did not become available.");
}

const chromeProcess = spawn(
  chrome,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--ignore-gpu-blocklist",
    "--enable-webgl",
    "--use-angle=swiftshader",
    "--use-gl=angle",
    `--remote-debugging-port=${debugPort}`,
    "about:blank",
  ],
  { stdio: "ignore" }
);

try {
  const target = await openTarget(caseStudyUrl);
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  let id = 0;
  await request(socket, ++id, "Runtime.enable");
  await request(socket, ++id, "Page.enable");
  await delay(1_500);
  const evaluate = async expression => {
    const result = await request(socket, ++id, "Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    return result.result.value;
  };
  const navigate = async url => {
    await request(socket, ++id, "Page.navigate", { url });
    await delay(2_000);
  };
  const clickButtonByText = text =>
    evaluate(
      `([...document.querySelectorAll('button')].find(button => button.textContent?.includes(${JSON.stringify(text)})) || {}).click?.()`
    );
  const waitForCondition = async (expression, label) => {
    for (let attempt = 0; attempt < 24; attempt += 1) {
      if (await evaluate(expression)) return;
      await delay(500);
    }
    throw new Error(`Timed out waiting for ${label}.`);
  };

  await waitForCondition(
    `Boolean([...document.querySelectorAll('button')].find(button => button.textContent?.includes('Load 3D derivative')))`,
    "the initial viewer control"
  );

  const initial = JSON.parse(
    await evaluate(`JSON.stringify({
    loadButton: Boolean([...document.querySelectorAll('button')].find(button => button.textContent?.includes('Load 3D derivative'))),
    poster: Boolean([...document.querySelectorAll('button')].find(button => button.textContent?.includes('Load 3D derivative'))?.closest('.tes-tech-card')?.querySelector('img'))
  })`)
  );
  if (!initial.loadButton || !initial.poster)
    throw new Error(
      "Viewer did not start with the reviewed static poster and explicit load control."
    );

  await clickButtonByText("Load 3D derivative");
  await delay(150);
  const loading = JSON.parse(
    await evaluate(
      `JSON.stringify({ loadingCopy: document.body.textContent?.includes('LOADING MODEL…'), canvas: Boolean(document.querySelector('canvas')) })`
    )
  );
  if (!loading.loadingCopy)
    throw new Error(
      `Viewer loading UI was not observable: ${JSON.stringify(loading)}`
    );

  await delay(8_000);
  const active = JSON.parse(
    await evaluate(`JSON.stringify({
    canvas: Boolean(document.querySelector('canvas')),
    fallback: document.body.textContent?.includes('The interactive model could not load'),
    activeCopy: document.body.textContent?.includes('DRAG TO ORBIT'),
    glbLoaded: performance.getEntriesByType('resource').some(entry => entry.name.endsWith('.glb')),
    reset: Boolean([...document.querySelectorAll('button')].find(button => button.textContent?.includes('Reset model view'))),
    fullscreen: Boolean([...document.querySelectorAll('button')].find(button => button.textContent?.includes('Open fullscreen model'))),
    cameraPosition: document.querySelector('canvas')?.dataset.cameraPosition
  })`)
  );
  if (
    !active.canvas ||
    active.fallback ||
    !active.activeCopy ||
    !active.glbLoaded ||
    !active.reset ||
    !active.fullscreen ||
    !active.cameraPosition
  ) {
    throw new Error(
      `Viewer did not reach the expected active WebGL state: ${JSON.stringify(active)}`
    );
  }

  await evaluate(`(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    canvas.scrollIntoView({ block: 'center', behavior: 'instant' });
    for (let element = canvas.parentElement; element; element = element.parentElement) {
      if (element.scrollHeight > element.clientHeight) element.scrollTop = Math.max(0, canvas.offsetTop - element.clientHeight / 2);
    }
    window.scrollTo({ top: Math.max(0, canvas.getBoundingClientRect().top + window.scrollY - 120), behavior: 'instant' });
  })()`);
  await delay(350);
  const canvasRect = JSON.parse(
    await evaluate(
      `JSON.stringify(document.querySelector('canvas')?.getBoundingClientRect().toJSON())`
    )
  );
  const startX = Math.round(canvasRect.x + canvasRect.width / 2);
  const startY = Math.round(canvasRect.y + canvasRect.height / 2);
  const pointerTarget = await evaluate(
    `document.elementFromPoint(${startX}, ${startY})?.tagName`
  );
  if (pointerTarget !== "CANVAS")
    throw new Error(
      `Viewer pointer target is not the visible canvas: ${JSON.stringify({ canvasRect, pointerTarget })}`
    );
  await request(socket, ++id, "Input.dispatchMouseEvent", {
    type: "mouseMoved",
    x: startX,
    y: startY,
    button: "none",
    buttons: 0,
    pointerType: "mouse",
  });
  await request(socket, ++id, "Input.dispatchMouseEvent", {
    type: "mousePressed",
    x: startX,
    y: startY,
    button: "left",
    buttons: 1,
    clickCount: 1,
    pointerType: "mouse",
  });
  await request(socket, ++id, "Input.dispatchMouseEvent", {
    type: "mouseMoved",
    x: startX + 120,
    y: startY + 42,
    button: "left",
    buttons: 1,
    pointerType: "mouse",
  });
  await request(socket, ++id, "Input.dispatchMouseEvent", {
    type: "mouseReleased",
    x: startX + 120,
    y: startY + 42,
    button: "left",
    buttons: 0,
    clickCount: 1,
    pointerType: "mouse",
  });
  await delay(500);
  const orbitPosition = await evaluate(
    `document.querySelector('canvas')?.dataset.cameraPosition`
  );
  if (!orbitPosition || orbitPosition === active.cameraPosition)
    throw new Error(
      `Drag did not change the model camera position: ${JSON.stringify({ before: active.cameraPosition, after: orbitPosition })}`
    );

  await clickButtonByText("Reset model view");
  await delay(8_500);
  const reset = JSON.parse(
    await evaluate(`JSON.stringify({
    canvas: Boolean(document.querySelector('canvas')),
    activeCopy: document.body.textContent?.includes('DRAG TO ORBIT'),
    fallback: document.body.textContent?.includes('The interactive model could not load'),
    cameraPosition: document.querySelector('canvas')?.dataset.cameraPosition
  })`)
  );
  if (
    !reset.canvas ||
    !reset.activeCopy ||
    reset.fallback ||
    reset.cameraPosition !== active.cameraPosition
  ) {
    throw new Error(
      `Viewer reset did not restore the settled initial framing: ${JSON.stringify({ active, orbitPosition, reset })}`
    );
  }

  await navigate(`${caseStudyUrl}?tesViewerTest=invalid`);
  await clickButtonByText("Load 3D derivative");
  await delay(4_000);
  const invalidFallback = JSON.parse(
    await evaluate(`JSON.stringify({
    fallback: document.body.textContent?.includes('The interactive model could not load'),
    reviewedDrawing: Boolean([...document.querySelectorAll('p')].find(paragraph => paragraph.textContent?.includes('The interactive model could not load'))?.closest('.tes-tech-card')?.querySelector('img')),
    rawIfcMentioned: document.body.textContent?.includes('.ifc')
  })`)
  );
  if (
    !invalidFallback.fallback ||
    !invalidFallback.reviewedDrawing ||
    invalidFallback.rawIfcMentioned
  ) {
    throw new Error(
      `Invalid public GLB did not return to the reviewed static drawing fallback: ${JSON.stringify(invalidFallback)}`
    );
  }

  console.log(
    JSON.stringify(
      { initial, loading, active, orbitPosition, reset, invalidFallback },
      null,
      2
    )
  );
  socket.close();
} finally {
  chromeProcess.kill("SIGTERM");
}
