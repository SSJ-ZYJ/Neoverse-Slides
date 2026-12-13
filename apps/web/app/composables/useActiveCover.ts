import { portalCoverKey } from '~/utils/portal'

export function useActiveCover() {
  const active = useState<string | undefined>(portalCoverKey)

  function activate(slug: string | undefined) {
    active.value = slug
  }

  return { active, activate }
}
