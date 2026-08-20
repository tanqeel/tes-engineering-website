ALTER TABLE `projects` DROP INDEX `projects_archive_root_unique`;--> statement-breakpoint
ALTER TABLE `projects` ADD `sourceProjectReference` varchar(768) NOT NULL;--> statement-breakpoint
ALTER TABLE `projects` ADD CONSTRAINT `projects_source_project_reference_unique` UNIQUE(`sourceProjectReference`);