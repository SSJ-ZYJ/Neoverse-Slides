export function usePortalTransitionPending() {
  return useState('portal-view-transition-pending', () => false)
}
