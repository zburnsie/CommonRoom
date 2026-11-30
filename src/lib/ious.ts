import { useApp } from '../data/store'

/**
 * Whether IOUs are on for your room. It's a room setting any roommate can change
 * in Settings, off until someone turns it on. With no room (logged out), they're off.
 */
export function useIousEnabled(): boolean {
  const { room } = useApp()
  return room?.iousEnabled ?? false
}
