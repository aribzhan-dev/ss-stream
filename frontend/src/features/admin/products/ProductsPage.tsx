import { Pencil, Plus, Trash2 } from 'lucide-react'

import type { Product } from '@/shared/api/types'
import { Badge, Button, ConfirmDialog, EmptyState, LoadingState, Modal } from '@/shared/ui'

import { productsApi } from '../api'
import { PageHeader } from '../components/PageHeader'
import { useDialogState } from '../components/useDialogState'
import { ProductForm } from './ProductForm'

const FORM_ID = 'product-form'

export default function ProductsPage() {
  const products = productsApi.useList()
  const save = productsApi.useSave()
  const remove = productsApi.useRemove()
  const dialog = useDialogState<Product>()

  return (
    <>
      <PageHeader
        title="Системы"
        description="Продукты SS Stream. Каждая система имеет свой набор тарифов."
        actions={
          <Button onClick={dialog.openCreate}>
            <Plus className="size-4" />
            Новая система
          </Button>
        }
      />

      {products.isPending ? (
        <LoadingState />
      ) : !products.data?.length ? (
        <EmptyState title="Систем пока нет" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {products.data.map((product) => (
            <article key={product.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">{product.name.ru}</h3>
                  <p className="text-sm text-muted">{product.name.kk}</p>
                </div>
                <Badge tone="blue">{product.slug}</Badge>
              </div>
              <p className="flex-1 text-sm text-muted">{product.description.ru}</p>
              <div className="flex flex-wrap items-center gap-2">
                <Badge dot tone={product.is_active ? 'green' : 'gray'}>{product.is_active ? 'На сайте' : 'Скрыта'}</Badge>
                <Badge>Тарифов: {product.plans_count}</Badge>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => dialog.openEdit(product)}>
                  <Pencil className="size-3.5" />
                  Изменить
                </Button>
                <Button size="sm" variant="ghost" className="hover:text-red-500" onClick={() => dialog.openDelete(product)}>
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
        title={dialog.editing ? `Система «${dialog.editing.name.ru}»` : 'Новая система'}
        onClose={dialog.close}
        footer={
          <>
            <Button variant="secondary" onClick={dialog.close}>Отмена</Button>
            <Button type="submit" form={FORM_ID} disabled={save.isPending}>Сохранить</Button>
          </>
        }
      >
        <ProductForm
          formId={FORM_ID}
          product={dialog.editing}
          onSubmit={(data) => save.mutate({ id: dialog.editing?.id, data }, { onSuccess: dialog.close })}
        />
      </Modal>

      <ConfirmDialog
        open={!!dialog.deleting}
        title="Удалить систему?"
        description={`Вместе с системой «${dialog.deleting?.name.ru ?? ''}» будут удалены все её тарифы (${dialog.deleting?.plans_count ?? 0}).`}
        isPending={remove.isPending}
        onClose={dialog.close}
        onConfirm={() => dialog.deleting && remove.mutate(dialog.deleting.id, { onSuccess: dialog.close })}
      />
    </>
  )
}
