export type ApplicationAvailability = { accepting: boolean; reason: 'open' | 'expired' | 'invalid-deadline' | 'invalid-time' }
export function jobApplicationAvailability(job: { applicationDeadline?: unknown } | null | undefined, at?: string): ApplicationAvailability
export function applicationAvailabilityMessage(availability: ApplicationAvailability): string
