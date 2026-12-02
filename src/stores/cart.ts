import { acceptHMRUpdate, defineStore } from 'pinia'
import { products } from '~/data/products'

export const useCartStore = defineStore('cart', () => {
  const items = ref<Record<number, number>>({})
  const open = ref(false)

  const lines = computed(() =>
    Object.entries(items.value)
      .map(([id, qty]) => ({ product: products.find(p => p.id === Number(id))!, qty }))
      .filter(l => l.product && l.qty > 0),
  )
  const count = computed(() => lines.value.reduce((n, l) => n + l.qty, 0))
  const total = computed(() => lines.value.reduce((n, l) => n + l.qty * l.product.price, 0))

  function add(id: number) {
    items.value[id] = (items.value[id] || 0) + 1
  }
  function remove(id: number) {
    if (!items.value[id])
      return
    items.value[id]--
    if (items.value[id] <= 0)
      delete items.value[id]
  }
  function clear() {
    items.value = {}
  }

  return { items, open, lines, count, total, add, remove, clear }
})

if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useCartStore as any, import.meta.hot))
