import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, MoveUpRight } from "lucide-react";

const navigation = [
  { label: "Services", href: "/services/structural-steel-detailing" },
  { label: "Evidence", href: "/projects" },
  { label: "Method", href: "/#method" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--tes-line)] bg-[oklch(0.125_0.018_247_/_0.78)] backdrop-blur-xl">
      <div className="container flex min-h-18 items-center justify-between gap-5">
        <a className="group inline-flex items-center gap-3" href="/" aria-label="Top Engineering Solutions home">
          <span className="grid size-9 place-items-center border border-[var(--tes-orange)] font-['Space_Grotesk'] text-sm font-bold tracking-[-0.08em] text-[var(--tes-orange)]">TES</span>
          <span className="hidden leading-none sm:block">
            <span className="block font-['Space_Grotesk'] text-[0.7rem] font-bold tracking-[0.18em] text-[var(--tes-paper)]">TOP ENGINEERING</span>
            <span className="mt-1 block text-[0.59rem] font-bold tracking-[0.23em] text-[var(--tes-ice)]">SOLUTIONS</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navigation.map(item => (
            <a className="text-xs font-semibold tracking-[0.08em] text-[var(--tes-ice)] transition-colors hover:text-[var(--tes-paper)]" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="tes-button-primary hidden min-h-10 px-3.5 text-[0.65rem] md:inline-flex" href="/contact">
          Start a quote <MoveUpRight className="size-3.5" aria-hidden="true" />
        </a>

        <Sheet>
          <SheetTrigger asChild>
            <button className="grid size-10 place-items-center border border-[var(--tes-line)] text-[var(--tes-paper)] lg:hidden" type="button">
              <Menu className="size-5" aria-hidden="true" />
              <span className="sr-only">Open navigation menu</span>
            </button>
          </SheetTrigger>
          <SheetContent className="w-[min(25rem,88vw)] border-[var(--tes-line)] bg-[var(--tes-deep)] p-0" side="right">
            <SheetHeader className="border-b border-[var(--tes-line)] px-6 py-7">
              <SheetTitle className="font-['Space_Grotesk'] text-lg tracking-[-0.04em] text-[var(--tes-paper)]">Navigation</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col px-6 py-6" aria-label="Mobile navigation">
              {navigation.map((item, index) => (
                <SheetClose asChild key={item.href}>
                  <a className="flex items-center justify-between border-b border-[var(--tes-line)] py-5 font-['Space_Grotesk'] text-xl tracking-[-0.04em] text-[var(--tes-paper)]" href={item.href}>
                    <span>{item.label}</span>
                    <span className="text-xs tracking-[0.14em] text-[var(--tes-orange)]">0{index + 1}</span>
                  </a>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto p-6">
              <SheetClose asChild>
                <a className="tes-button-primary w-full" href="/contact">Start a quote <MoveUpRight className="size-4" aria-hidden="true" /></a>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
