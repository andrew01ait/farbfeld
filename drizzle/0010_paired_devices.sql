CREATE TABLE `device_links` (
	`id` text PRIMARY KEY NOT NULL,
	`owner_hash` text NOT NULL,
	`guest_hash` text,
	`invite_hash` text,
	`owner_name` text NOT NULL,
	`guest_name` text,
	`invite_expires` integer NOT NULL,
	`expires_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `device_links_owner_hash_unique` ON `device_links` (`owner_hash`);--> statement-breakpoint
CREATE UNIQUE INDEX `device_links_guest_hash_unique` ON `device_links` (`guest_hash`);--> statement-breakpoint
CREATE INDEX `device_links_expiry` ON `device_links` (`expires_at`);--> statement-breakpoint
CREATE TABLE `device_room_grants` (
	`link_id` text NOT NULL,
	`room_code` text NOT NULL,
	`player_id` text NOT NULL,
	`recipient` text NOT NULL,
	PRIMARY KEY(`link_id`, `room_code`, `recipient`),
	FOREIGN KEY (`link_id`) REFERENCES `device_links`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`room_code`) REFERENCES `rooms`(`code`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `device_room_grants_room` ON `device_room_grants` (`room_code`);