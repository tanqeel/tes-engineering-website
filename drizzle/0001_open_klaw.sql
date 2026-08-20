CREATE TABLE `consentRecords` (
	`id` int AUTO_INCREMENT NOT NULL,
	`quoteRequestId` int,
	`consentType` varchar(96) NOT NULL,
	`policyVersion` varchar(32) NOT NULL,
	`granted` boolean NOT NULL,
	`recordedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `consentRecords_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `evidenceAssets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`archiveRoot` varchar(512) NOT NULL,
	`sourceFilename` varchar(512) NOT NULL,
	`sourceFormat` varchar(32) NOT NULL,
	`derivativeFilename` varchar(512) NOT NULL,
	`derivativeType` varchar(96) NOT NULL,
	`assetType` enum('image','drawing','diagram','document-poster','model-poster') NOT NULL,
	`storageUrl` varchar(1024) NOT NULL,
	`mimeType` varchar(128) NOT NULL,
	`width` int,
	`height` int,
	`caption` text NOT NULL,
	`altText` text NOT NULL,
	`intendedPageUse` varchar(160) NOT NULL,
	`redactionNotes` text NOT NULL,
	`publicationStatus` enum('internal','selected','derived','review-ready','published','withdrawn') NOT NULL DEFAULT 'derived',
	`redactionReviewed` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `evidenceAssets_id` PRIMARY KEY(`id`),
	CONSTRAINT `evidence_assets_storage_url_unique` UNIQUE(`storageUrl`)
);
--> statement-breakpoint
CREATE TABLE `modelAssets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`sourceArchiveReference` varchar(512) NOT NULL,
	`derivativeFormat` varchar(16),
	`storageUrl` varchar(1024),
	`posterEvidenceAssetId` int,
	`componentCount` int,
	`performanceBudgetKb` int,
	`publicationStatus` enum('internal','selected','derived','review-ready','published','withdrawn') NOT NULL DEFAULT 'internal',
	`fallbackReady` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `modelAssets_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `projectEvidence` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`evidenceAssetId` int NOT NULL,
	`evidenceRole` enum('hero','gallery','comparison','process','supporting') NOT NULL DEFAULT 'supporting',
	`position` int NOT NULL DEFAULT 0,
	`isFeatured` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `projectEvidence_id` PRIMARY KEY(`id`),
	CONSTRAINT `project_evidence_unique` UNIQUE(`projectId`,`evidenceAssetId`,`evidenceRole`)
);
--> statement-breakpoint
CREATE TABLE `projectServices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`serviceId` int NOT NULL,
	`position` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `projectServices_id` PRIMARY KEY(`id`),
	CONSTRAINT `project_services_unique` UNIQUE(`projectId`,`serviceId`)
);
--> statement-breakpoint
CREATE TABLE `projects` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(160) NOT NULL,
	`title` varchar(255) NOT NULL,
	`market` varchar(96) NOT NULL,
	`projectType` varchar(160),
	`archiveRoot` varchar(512) NOT NULL,
	`evidenceSummary` text NOT NULL,
	`webReadinessScore` int,
	`featuredRank` int,
	`publicationStatus` enum('internal','selected','derived','review-ready','published','withdrawn') NOT NULL DEFAULT 'selected',
	`isFeatured` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `projects_id` PRIMARY KEY(`id`),
	CONSTRAINT `projects_slug_unique` UNIQUE(`slug`),
	CONSTRAINT `projects_archive_root_unique` UNIQUE(`archiveRoot`)
);
--> statement-breakpoint
CREATE TABLE `quoteAttachments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`quoteRequestId` int NOT NULL,
	`storageKey` varchar(1024) NOT NULL,
	`originalFilename` varchar(512) NOT NULL,
	`mimeType` varchar(128) NOT NULL,
	`byteSize` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `quoteAttachments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `quoteRequests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(160) NOT NULL,
	`company` varchar(255),
	`email` varchar(320) NOT NULL,
	`phone` varchar(64),
	`country` varchar(96),
	`projectType` varchar(160) NOT NULL,
	`requestedService` varchar(160) NOT NULL,
	`projectScope` text NOT NULL,
	`projectSize` varchar(160),
	`timeline` varchar(160),
	`notes` text,
	`privacyPolicyVersion` varchar(32) NOT NULL,
	`status` enum('new','reviewed','contacted','archived') NOT NULL DEFAULT 'new',
	`submittedAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `quoteRequests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `services` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(128) NOT NULL,
	`name` varchar(160) NOT NULL,
	`summary` text NOT NULL,
	`position` int NOT NULL DEFAULT 0,
	`publicationStatus` enum('internal','selected','derived','review-ready','published','withdrawn') NOT NULL DEFAULT 'published',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `services_id` PRIMARY KEY(`id`),
	CONSTRAINT `services_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
ALTER TABLE `consentRecords` ADD CONSTRAINT `consentRecords_quoteRequestId_quoteRequests_id_fk` FOREIGN KEY (`quoteRequestId`) REFERENCES `quoteRequests`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `evidenceAssets` ADD CONSTRAINT `evidenceAssets_projectId_projects_id_fk` FOREIGN KEY (`projectId`) REFERENCES `projects`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `modelAssets` ADD CONSTRAINT `modelAssets_projectId_projects_id_fk` FOREIGN KEY (`projectId`) REFERENCES `projects`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `modelAssets` ADD CONSTRAINT `modelAssets_posterEvidenceAssetId_evidenceAssets_id_fk` FOREIGN KEY (`posterEvidenceAssetId`) REFERENCES `evidenceAssets`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `projectEvidence` ADD CONSTRAINT `projectEvidence_projectId_projects_id_fk` FOREIGN KEY (`projectId`) REFERENCES `projects`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `projectEvidence` ADD CONSTRAINT `projectEvidence_evidenceAssetId_evidenceAssets_id_fk` FOREIGN KEY (`evidenceAssetId`) REFERENCES `evidenceAssets`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `projectServices` ADD CONSTRAINT `projectServices_projectId_projects_id_fk` FOREIGN KEY (`projectId`) REFERENCES `projects`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `projectServices` ADD CONSTRAINT `projectServices_serviceId_services_id_fk` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `quoteAttachments` ADD CONSTRAINT `quoteAttachments_quoteRequestId_quoteRequests_id_fk` FOREIGN KEY (`quoteRequestId`) REFERENCES `quoteRequests`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `consent_records_quote_idx` ON `consentRecords` (`quoteRequestId`,`recordedAt`);--> statement-breakpoint
CREATE INDEX `evidence_assets_project_publication_idx` ON `evidenceAssets` (`projectId`,`publicationStatus`);--> statement-breakpoint
CREATE INDEX `model_assets_project_publication_idx` ON `modelAssets` (`projectId`,`publicationStatus`);--> statement-breakpoint
CREATE INDEX `project_evidence_project_position_idx` ON `projectEvidence` (`projectId`,`position`);--> statement-breakpoint
CREATE INDEX `project_services_service_idx` ON `projectServices` (`serviceId`,`position`);--> statement-breakpoint
CREATE INDEX `projects_publication_featured_idx` ON `projects` (`publicationStatus`,`isFeatured`,`featuredRank`);--> statement-breakpoint
CREATE INDEX `quote_attachments_quote_idx` ON `quoteAttachments` (`quoteRequestId`);--> statement-breakpoint
CREATE INDEX `quote_requests_status_submitted_idx` ON `quoteRequests` (`status`,`submittedAt`);