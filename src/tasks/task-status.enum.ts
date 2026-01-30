/**
 * TaskStatus
 * ==========
 * Defines workflow states for a task.
 * This is part of the domain model and is persisted in the DB.
 */
export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}
