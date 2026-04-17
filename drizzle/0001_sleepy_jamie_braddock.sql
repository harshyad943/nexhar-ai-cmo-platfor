CREATE TABLE `onboarding_responses` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_type` text NOT NULL,
	`goals` text NOT NULL,
	`goals_description` text NOT NULL,
	`platforms` text NOT NULL,
	`content_style` text NOT NULL,
	`custom_style` text,
	`team_size` text,
	`full_name` text NOT NULL,
	`email` text NOT NULL,
	`company_name` text,
	`booking_date` text NOT NULL,
	`booking_time` text NOT NULL,
	`created_at` text NOT NULL
);
