import { useLocale } from '../../i18n/context'
import type { ProjectStatus } from '../../lib/api/types'

/** Estado real do projecto (nunca apresenta um projecto em curso como concluído). */
export function StatusBadge({ status }: { status: ProjectStatus | null }) {
  const { t } = useLocale()
  return status ? <span>{t.projects.status[status]}</span> : null
}
