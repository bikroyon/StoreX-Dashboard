import { defineStore } from 'pinia'
import type { Product } from '~/types/product'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [] as Product[],
    loading: false,
    error: null as string | null,
  }),
  persist:true,
  getters: {
    allProducts: (state) => state.products,

    productBySlug: (state) => {
      return (slug: string) =>
        state.products.find(p => p.slug === slug)
    },

    inStockProducts: (state) =>
      state.products.filter(p => (p.stock ?? 0) > 0),
  },

  actions: {
    async fetchProducts() {
      const config = useRuntimeConfig()
      this.loading = true
      this.error = null

      try {
        const data = await $fetch<Product[]>(
          `${config.public.apiBase}/products`
        )
        this.products = data || []
      } catch (err: any) {
        this.error = err.message || 'Failed to load products'
      } finally {
        this.loading = false
      }
    },

    async fetchSingleProduct(slug: string) {
      const config = useRuntimeConfig()

      try {
        const { data } = await useFetch<Product>(
          `${config.public.apiBase}/products/${slug}`
        )

        if (data.value) {
          const index = this.products.findIndex(
            p => p.slug === slug
          )

          if (index !== -1) {
            this.products[index] = data.value
          } else {
            this.products.push(data.value)
          }
        }
      } catch (e) {
        console.error('Product fetch failed')
      }
    },
  },
})
