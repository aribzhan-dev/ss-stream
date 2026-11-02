import type { Lead } from '@/shared/api/types'
import { localize } from '@/shared/i18n'
import { buildWhatsAppUrl, renderTemplate } from '@/shared/lib/whatsapp'

import { useAdminSettings, useUpdateLeadStatus } from '../api'

export function useWhatsApp() {
  const settings = useAdminSettings()
  const updateStatus = useUpdateLeadStatus()

  const buildMessage = (lead: Lead): string => {
    const template = localize(settings.data?.whatsapp_template, lead.language)
    return renderTemplate(template, {
      name: lead.name,
      phone: lead.phone,
      company: lead.company ?? '',
      plan: lead.plan_name ?? '',
    })
  }

  const openChat = (lead: Lead) => {
    window.open(buildWhatsAppUrl(lead.phone, buildMessage(lead)), '_blank', 'noopener,noreferrer')
    if (lead.status === 'new') updateStatus.mutate({ id: lead.id, status: 'in_progress' })
  }

  return { isReady: settings.isSuccess, buildMessage, openChat }
}
