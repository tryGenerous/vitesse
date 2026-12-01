import { acceptHMRUpdate, defineStore } from 'pinia'
import { productById } from '~/data/products'

export const useCartStore = defineStore('cart', () => {
  /** product id -> quantity */
  const items = ref<Record<string, number>>({})
  const isOpen = ref(false)

  const lines = computed(() =>
    Object.entries(items.value)
      .map(([id, qty]) => ({ product: productById(id), qty }))
      .filter((l): l is { product: NonNullable<typeof l.product>, qty: number } => !!l.product && l.qty > 0),
  )
  const count = computed(() => lines.value.reduce((sum, l) => sum + l.qty, 0))
  const total = computed(() => lines.value.reduce((sum, l) => sum + l.qty * l.product.price, 0))

  function add(id: string) {
    items.value = { ...items.value, [id]: (items.value[id] || 0) + 1 }
  }
  function setQty(id: string, qty: number) {
    const next = { ...items.value }
    if (qty <= 0)
      delete next[id]
    else
      next[id] = qty
    items.value = next
  }
  function clear() {
    items.value = {}
  }
  function open() {
    isOpen.value = true
  }
  function close() {
    isOpen.value = false
  }

  return { items, isOpen, lines, count, total, add, setQty, clear, open, close }
})

if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useCartStore as any, import.meta.hot))
