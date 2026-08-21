# TES Enquiry Delivery and Operations Handoff

**Updated:** 21 August 2026

## Current enquiry delivery

The public TES enquiry form validates and saves the message-only scope through the existing server contract. After a successful save, the visitor can choose either **Open WhatsApp** or **Open email**. Each action opens the visitor’s own application with the already-submitted enquiry pre-filled for the public TES contact recipient.

The direct WhatsApp and email handoffs remain **visitor-controlled**: they require no API key, provider account, webhook, or paid service, and they do not silently transmit a second copy from the visitor’s device.

After the validated record is saved, the server also attempts a free FormSubmit email notification to TES. This delivery attempt is isolated from form persistence: a provider timeout or rejection never turns a saved enquiry into a failed submission. The first delivery request sends `topengineeringsolutions25@gamil.com` a one-time FormSubmit activation email. The TES inbox owner must open that message and confirm activation before subsequent email notifications can arrive. Until that is complete, the visitor-controlled WhatsApp and email options remain the appropriate direct follow-up paths.

## Automatic delivery boundary

| Delivery option                 | Current status       | Requirement before activation                                                                                                                                              |
| ------------------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Form persistence                | Implemented          | None; the existing validated server path records the message.                                                                                                              |
| Pre-filled WhatsApp handoff     | Implemented          | Visitor must review and send in WhatsApp. A WhatsApp link cannot automatically send a message.                                                                             |
| Pre-filled email handoff        | Implemented          | Visitor must review and send in their mail application. A `mailto:` link cannot automatically send a message.                                                              |
| Automatic owner email           | Implemented          | Delivered through FormSubmit’s free form-to-email endpoint. The TES recipient must complete the provider’s one-time activation message after the first production enquiry. |
| Automatic WhatsApp notification | Requires credentials | A WhatsApp Business/API provider account, verified business number, and server-side credential are required.                                                               |

## Hosting, domain, and backup handoff

The active website uses Manus-managed deployment and managed storage. If TES connects a custom domain, the domain owner should complete the DNS binding in the project’s domain settings. Production backups and restoration decisions remain an operational responsibility: retain a controlled export of the approved public project registry and original client-approved source library outside the public web application. No local source archive, API credential, or raw engineering file should be deployed publicly.
