CREATE TABLE `admin_config` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`access_key` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `answers` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`assessment_id` integer NOT NULL,
	`question_id` integer NOT NULL,
	`selected_option` integer NOT NULL,
	`response_time_ms` integer NOT NULL,
	`answered_at` integer NOT NULL,
	FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `assessments` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`employee_id` integer NOT NULL,
	`status` text NOT NULL,
	`current_question_id` integer,
	`started_at` integer NOT NULL,
	`completed_at` integer,
	FOREIGN KEY (`employee_id`) REFERENCES `employees`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `employees` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`employee_number` text NOT NULL,
	`name` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `employees_employee_number_unique` ON `employees` (`employee_number`);--> statement-breakpoint
CREATE TABLE `questions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`text` text NOT NULL,
	`type` text NOT NULL,
	`category` text NOT NULL,
	`difficulty` integer NOT NULL,
	`options` text NOT NULL,
	`scoring_weights` text NOT NULL,
	`next_question_map` text,
	`is_active` integer NOT NULL,
	`order_num` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `results` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`assessment_id` integer NOT NULL,
	`role_scores` text NOT NULL,
	`recommended_role` text,
	`fit_percentage` real,
	`credibility_score` real,
	`strengths` text,
	`development_areas` text,
	`overall_notes` text,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `roles` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`name_ar` text NOT NULL,
	`description` text NOT NULL,
	`category` text NOT NULL,
	`required_traits` text NOT NULL,
	`is_active` integer NOT NULL
);
