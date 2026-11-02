import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import type { Plan } from '@/shared/api/types'
import { cn } from '@/shared/lib/cn'
import { Button, buttonClasses, ConfirmDialog, EmptyState, LoadingState, Modal } from '@/shared/ui'

import { plansApi, productsApi } from '../api'
import { PageHeader } from '../components/PageHeader'
import { useDialogState } from '../components/useDialogState'
import { PlanCard } from './PlanCard'
import { PlanForm } from './PlanForm'

const FORM_ID = 'plan-form'

export default function PlansPage() {
  const products = productsApi.useList()
  const [productId, setProductId] = useState<number | undefined>()
  const activeProductId = productId ?? products.data?.[0]?.id
  const plans = plansApi.useList({ product_id: activeProductId })
  const save = plansApi.useSave()
  const remove = plansApi.useRemove()
  const dialog = useDialogState<Plan>()

  if (products.isPending) return <LoadingState />

  if (!products.data?.length) {
    return (
      <>
        <PageHeader title="Тарифы" />
        <EmptyState
          title="Сначала создайте систему, к которой будут относиться тарифы"
          action={<Link to="/admin/products" className={buttonClasses('primary', 'sm')}>Перейти к системам</Link>}
        />
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Тарифы"
        description="Цены, скидки и состав тарифов по каждой системе"
        actions={
          <Button onClick={dialog.openCreate}>
            <Plus className="size-4" />
            Новый тариф
          </Button>
        }
      />

      <div className="mb-6 flex flex-wrap gap-1 rounded-2xl border border-border bg-surface p-1 w-fit">
        {products.data.map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => setProductId(product.id)}
            className={cn(
              'rounded-xl px-4 py-2 text-sm font-semibold transition-colors',
              product.id === activeProductId ? 'bg-brand-600 text-white' : 'text-muted hover:text-fg',
            )}
          >
            {product.name.ru}
            <span className="ml-2 opacity-60">{product.plans_count}</span>
          </button>
        ))}
      </div>

      {plans.isPending ? (
        <LoadingState />
      ) : plans.data?.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {plans.data.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onEdit={() => dialog.openEdit(plan)} onDelete={() => dialog.openDelete(plan)} />
          ))}
        </div>
      ) : (
        <EmptyState title="В этой системе пока нет тарифов" />
      )}

      <Modal
        wide
        open={dialog.isFormOpen}
        title={dialog.editing ? `Тариф «${dialog.editing.name.ru}»` : 'Новый тариф'}
        onClose={dialog.close}
        footer={
          <>
            <Button variant="secondary" onClick={dialog.close}>Отмена</Button>
            <Button type="submit" form={FORM_ID} disabled={save.isPending}>Сохранить</Button>
          </>
        }
      >
        <PlanForm
          formId={FORM_ID}
          plan={dialog.editing}
          products={products.data}
          defaultProductId={activeProductId}
          onSubmit={(data) => save.mutate({ id: dialog.editing?.id, data }, { onSuccess: dialog.close })}
        />
      </Modal>

      <ConfirmDialog
        open={!!dialog.deleting}
        title="Удалить тариф?"
        description={`Тариф «${dialog.deleting?.name.ru ?? ''}» пропадёт с сайта. Заявки сохранятся с названием тарифа.`}
        isPending={remove.isPending}
        onClose={dialog.close}
        onConfirm={() => dialog.deleting && remove.mutate(dialog.deleting.id, { onSuccess: dialog.close })}
      />
    </>
  )
}
