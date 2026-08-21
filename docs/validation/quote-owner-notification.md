# TES Quote Owner Notification

## Trigger and recipient

After a valid public quote enquiry has been stored successfully, the server now sends a **project-owner notification** through the existing protected Manus notification helper. The notification is created only on the server; no notification credentials, owner channels, or enquiry payload are exposed in the browser bundle.

The alert title identifies the requested TES service. Its private owner-facing content provides the enquiry contact details, project type, service, and submitted project message so the TES team can respond without first opening the database.

## Delivery behavior

Quote persistence remains the primary public transaction. Owner notification delivery is deliberately non-blocking: the visitor receives the existing saved-enquiry confirmation and optional visitor-controlled WhatsApp/email handoff after a successful save, even if the notification service is temporarily unavailable. A failed owner alert is recorded as a server warning for operational follow-up; it does not reveal internal delivery details to the visitor.

## Validation

The quote submission suite covers successful persistence plus notification delivery, accepted upstream failure, notification exception handling, and attachment-field rejection before database persistence. Type checking, the complete test suite, linting with zero errors, and the production build passed after the change. Existing lint warnings are limited to Fast Refresh export guidance in shared UI files and do not block the build.
