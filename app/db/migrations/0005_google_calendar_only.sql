-- Escopo reduzido ao Google Calendar (única fonte da verdade).
-- Remove o espelho do Google Tasks e os Lembretes manuais.
DROP TABLE IF EXISTS `GoogleTask`;
--> statement-breakpoint
DROP TABLE IF EXISTS `GoogleTaskList`;
--> statement-breakpoint
ALTER TABLE `GoogleAccount` DROP COLUMN `tasksAuthorized`;
--> statement-breakpoint
DELETE FROM `OAuthState` WHERE `mode` = 'connect_tasks';
--> statement-breakpoint
DELETE FROM `Event` WHERE `source` = 'manual';
