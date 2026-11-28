'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { PackagePlus, Pencil, Trash2, X } from 'lucide-react';
import { saveProduct, deleteProduct } from '@/actions/products';
import { discountPercent } from '@/lib/format';
import { inputClass, labelClass, primaryButton, secondaryButton } from '@/lib/ui';
import type { Category, Product } from '@/types/product';
import DiscountBadge from './DiscountBadge';
import Notice from './Notice';
import Price from './Price';
import ProductImage from './ProductImage';

const emptyForm = { nombre: '', marca: '', precio: '', precioRegular: '', descripcion: '', categoryId: '', imageUrl: '' };

export default function AdminPanel({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const editing = products.find((p) => p.id === editingId);
  const previewPct = discountPercent(formData.precio || 0, formData.precioRegular || null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await saveProduct(
        {
          nombre: formData.nombre,
          precio: parseFloat(formData.precio),
          descripcion: formData.descripcion || undefined,
          categoryId: formData.categoryId ? Number(formData.categoryId) : null,
          imageUrl: formData.imageUrl,
          marca: formData.marca,
          precioRegular: formData.precioRegular ? parseFloat(formData.precioRegular) : null,
        },
        editingId ?? undefined
      );
      setMessage({ ok: result.ok, text: result.message });
      if (result.ok) {
        setFormData(emptyForm);
        setEditingId(null);
        router.refresh();
      }
    });
  };

  const handleEdit = (product: Product) => {
    setFormData({
      nombre: product.nombre,
      marca: product.marca || '',
      precio: product.precio.toString(),
      precioRegular: product.precioRegular ? product.precioRegular.toString() : '',
      descripcion: product.descripcion || '',
      categoryId: product.categoryId ? String(product.categoryId) : '',
      imageUrl: product.imageUrl || '',
    });
    setEditingId(product.id);
    setMessage(null);
  };

  const handleDelete = (product: Product) => {
    if (!confirm(`¿Eliminar "${product.nombre}"? Esta acción no se puede deshacer.`)) return;
    setDeletingId(product.id);
    startTransition(async () => {
      const result = await deleteProduct(product.id);
      setMessage({ ok: result.ok, text: result.message });
      if (result.ok) {
        if (editingId === product.id) {
          setFormData(emptyForm);
          setEditingId(null);
        }
        router.refresh();
      }
      setDeletingId(null);
    });
  };

  const handleCancel = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Administrar productos</h1>
        <p className="tabular shrink-0 whitespace-nowrap pb-1 text-sm text-ink-mute">
          {products.length} {products.length === 1 ? 'producto' : 'productos'}
        </p>
      </div>

      {message && (
        <Notice tone={message.ok ? 'ok' : 'error'} className="mb-6">
          {message.text}
        </Notice>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-8">
        <section
          aria-labelledby="form-title"
          className="rounded-[8px] border border-line bg-panel p-5 lg:sticky lg:top-6"
        >
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 id="form-title" className="flex items-center gap-2 text-lg font-bold">
              {editingId ? (
                <Pencil className="size-4" strokeWidth={2.25} aria-hidden />
              ) : (
                <PackagePlus className="size-4" strokeWidth={2.25} aria-hidden />
              )}
              {editingId ? 'Editar producto' : 'Nuevo producto'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex size-8 items-center justify-center rounded-[4px] text-ink-soft hover:bg-shelf hover:text-ink"
                aria-label="Cancelar edición"
              >
                <X className="size-4" strokeWidth={2.25} aria-hidden />
              </button>
            )}
          </div>

          {editing && (
            <p className="-mt-3 mb-4 text-sm text-ink-soft">
              Editando <span className="font-semibold text-ink">{editing.nombre}</span>
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="f-nombre" className={labelClass}>Nombre</label>
              <input
                id="f-nombre"
                type="text"
                required
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="f-marca" className={labelClass}>Marca</label>
                <input
                  id="f-marca"
                  type="text"
                  value={formData.marca}
                  onChange={(e) => setFormData({ ...formData, marca: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="f-categoria" className={labelClass}>Categoría</label>
                <select
                  id="f-categoria"
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  className={inputClass}
                >
                  <option value="">Sin categoría</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nombre}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="f-precio" className={labelClass}>Precio de venta</label>
                <input
                  id="f-precio"
                  type="number"
                  step="0.01"
                  min="0.01"
                  required
                  inputMode="decimal"
                  value={formData.precio}
                  onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                  className={`${inputClass} tabular`}
                />
              </div>
              <div>
                <label htmlFor="f-regular" className={labelClass}>Precio regular</label>
                <input
                  id="f-regular"
                  type="number"
                  step="0.01"
                  min="0.01"
                  inputMode="decimal"
                  placeholder="Opcional"
                  aria-describedby="f-regular-hint"
                  value={formData.precioRegular}
                  onChange={(e) => setFormData({ ...formData, precioRegular: e.target.value })}
                  className={`${inputClass} tabular`}
                />
              </div>
            </div>
            <p id="f-regular-hint" className="-mt-2 text-xs text-ink-mute">
              Si pones un precio regular mayor, el producto se muestra en oferta.
            </p>

            {formData.precio && Number(formData.precio) > 0 && (
              <div className="flex items-center justify-between gap-3 rounded-[6px] bg-ground px-3 py-2.5">
                <span className="text-xs font-semibold text-ink-soft">Así se verá:</span>
                <div className="flex items-center gap-2">
                  {previewPct !== null && (
                    <span className="tabular rounded-[4px] bg-sale px-2 py-1 text-xs font-bold leading-none text-panel">
                      -{previewPct}%
                    </span>
                  )}
                  <Price precio={formData.precio} precioRegular={formData.precioRegular || null} size="sm" />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="f-imagen" className={labelClass}>URL de la imagen</label>
              <input
                id="f-imagen"
                type="url"
                placeholder="https://…"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="f-descripcion" className={labelClass}>Descripción</label>
              <textarea
                id="f-descripcion"
                rows={3}
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="flex gap-2 pt-1">
              <button type="submit" disabled={pending} className={`${primaryButton} flex-1`}>
                {pending && !deletingId ? 'Guardando…' : editingId ? 'Guardar cambios' : 'Agregar producto'}
              </button>
              {editingId && (
                <button type="button" onClick={handleCancel} className={secondaryButton}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>

        <section aria-label="Productos" className="overflow-hidden rounded-[8px] border border-line bg-panel">
          {products.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <p className="font-semibold">Todavía no hay productos.</p>
              <p className="mt-1 text-sm text-ink-soft">
                Agrega el primero con el formulario; aparecerá aquí y en el catálogo.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-shelf/60 text-xs font-semibold text-ink-soft">
                  <tr>
                    <th scope="col" className="px-3 py-3 sm:px-4">Producto</th>
                    <th scope="col" className="hidden px-4 py-3 md:table-cell">Categoría</th>
                    <th scope="col" className="px-2 py-3 sm:px-4">Precio</th>
                    <th scope="col" className="px-4 py-3 text-right">
                      <span className="sr-only">Acciones</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {products.map((product) => {
                    const isEditing = editingId === product.id;
                    return (
                      <tr
                        key={product.id}
                        className={`transition-colors duration-150 ${
                          isEditing ? 'bg-volt/15' : 'hover:bg-ground'
                        } ${deletingId === product.id ? 'opacity-50' : ''}`}
                      >
                        <td className="px-3 py-3 sm:px-4">
                          <div className="flex items-center gap-3">
                            <ProductImage
                              src={product.imageUrl}
                              alt=""
                              className="hidden size-11 shrink-0 rounded-[3px] border border-line sm:flex [&_svg]:size-4 [&_span]:hidden"
                            />
                            <div className="min-w-0">
                              <p className="font-semibold text-ink">{product.nombre}</p>
                              <p className="mt-0.5 text-xs text-ink-mute">
                                {product.marca ?? 'Sin marca'}
                                <span className="md:hidden"> · {product.category?.nombre ?? 'Sin categoría'}</span>
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="hidden px-4 py-3 text-ink-soft md:table-cell">
                          {product.category?.nombre ?? 'Sin categoría'}
                        </td>
                        <td className="px-2 py-3 sm:px-4">
                          <div className="flex items-start gap-2">
                            <Price precio={product.precio} precioRegular={product.precioRegular} size="sm" />
                            <DiscountBadge
                              precio={product.precio}
                              precioRegular={product.precioRegular}
                              className="hidden sm:inline-block"
                            />
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-2 py-3 text-right sm:px-4">
                          <button
                            onClick={() => handleEdit(product)}
                            aria-label={`Editar ${product.nombre}`}
                            className="inline-flex items-center gap-1 rounded-[4px] px-2 py-1.5 font-semibold text-ink-soft transition-colors duration-200 hover:bg-shelf hover:text-ink"
                          >
                            <Pencil className="size-3.5" strokeWidth={2.25} aria-hidden />
                            <span className="hidden sm:inline">Editar</span>
                          </button>
                          <button
                            onClick={() => handleDelete(product)}
                            disabled={pending}
                            aria-label={`Eliminar ${product.nombre}`}
                            className="inline-flex items-center gap-1 rounded-[4px] px-2 py-1.5 sm:ml-1 font-semibold text-error transition-colors duration-200 hover:bg-error-bg disabled:opacity-50"
                          >
                            <Trash2 className="size-3.5" strokeWidth={2.25} aria-hidden />
                            <span className="hidden sm:inline">
                              {deletingId === product.id ? 'Eliminando…' : 'Eliminar'}
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
