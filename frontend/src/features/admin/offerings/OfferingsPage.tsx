import { Pencil, Plus, Trash2 } from 'lucide-react'

import type { Offering, OfferingPrice } from '@/shared/api/types'
import { formatMoney } from '@/shared/lib/format'
import { Badge, Button, ConfirmDialog, EmptyState, LoadingState, Modal } from '@/shared/ui'

import { offeringsApi } from '../api'
import { PageHeader } from '../components/PageHeader'
import { useDialogState } from '../components/useDialogState'
import { OfferingForm } from './OfferingForm'

const FORM_ID = 'offering-form'
const UNIT_LABEL = { one_time: '', hour: '/ час', month: '/ мес' } as const

function priceLabel(price: OfferingPrice): string {
  if (price.price === null) return 'Договорная'
  return `${price.is_starting_price ? 'от ' : ''}${formatMoney(price.price)} ${UNIT_LABEL[price.unit]}`.trim()
}

export default function OfferingsPage() {
  const offerings = offeringsApi.useList()
  const save = offeringsApi.useSave()
  const remove = offeringsApi.useRemove()
  const dialog = useDialogState<Offering>()

  return (
    <>
      <PageHeader
        title="Услуги"
        description="Дополнительные услуги SS Stream и их прайс-листы"
        actions={
          <Button onClick={dialog.openCreate}>
            <Plus className="size-4" />
            Новая услуга
          </Button>
        }
      />

      {offerings.isPending ? (
        <LoadingState />
      ) : !offerings.data?.length ? (
        <EmptyState title="Услуг пока нет" />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {offerings.data.map((offering) => (
            <article key={offering.id} className="flex flex-col rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold">{offering.title.ru}</h3>
                <Badge dot tone={offering.is_active ? 'green' : 'gray'}>{offering.is_active ? 'На сайте' : 'Скрыта'}</Badge>
              </div>
              <ul className="mt-4 flex-1 divide-y divide-border">
                {offering.prices.map((price) => (
                  <li key={price.id} className="flex justify-between gap-4 py-2.5 text-sm">
                    <span>{price.label.ru}</span>
                    <span className="font-semibold whitespace-nowrap">{priceLabel(price)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => dialog.openEdit(offering)}>
                  <Pencil className="size-3.5" />
                  Изменить
                </Button>
                <Button size="sm" variant="ghost" className="hover:text-red-500" onClick={() => dialog.openDelete(offering)}>
                  <Trash2 className="size-3.5" />
                  Удалить
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        wide
        open={dialog.isFormOpen}
        title={dialog.editing ? `Услуга «${dialog.editing.title.ru}»` : 'Новая услуга'}
        onClose={dialog.close}
        footer={
          <>
            <Button variant="secondary" onClick={dialog.close}>Отмена</Button>
            <Button type="submit" form={FORM_ID} disabled={save.isPending}>Сохранить</Button>
          </>
        }
      >
        <OfferingForm
          formId={FORM_ID}
          offering={dialog.editing}
          onSubmit={(data) => save.mutate({ id: dialog.editing?.id, data }, { onSuccess: dialog.close })}
        />
      </Modal>

      <ConfirmDialog
        open={!!dialog.deleting}
        title="Удалить услугу?"
        description={`Услуга «${dialog.deleting?.title.ru ?? ''}» и её прайс-лист будут удалены.`}
        isPending={remove.isPending}
        onClose={dialog.close}
        onConfirm={() => dialog.deleting && remove.mutate(dialog.deleting.id, { onSuccess: dialog.close })}
      />
    </>
  )
}
