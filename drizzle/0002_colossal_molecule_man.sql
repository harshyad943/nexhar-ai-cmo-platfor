CREATE TABLE `nexhar_leads` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`full_name` text NOT NULL,
	`email` text NOT NULL,
	`role_type` text NOT NULL,
	`company_name` text,
	`social_platforms` text NOT NULL,
	`social_presence` text NOT NULL,
	`audience_size` text NOT NULL,
	`content_style` text NOT NULL,
	`growth_goals` text NOT NULL,
	`engagement_priorities` text NOT NULL,
	`website_url` text,
	`additional_requirements` text,
	`created_at` text NOT NULL
);
