import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  endpoints: (builder) => ({
    // get al products 
    getProducts: builder.query({
      query: ({ page = 1, limit = 10 }) =>
        `products?limit=${limit}&skip=${(page - 1) * limit}`,
    }),

    // get single product 
    getProduct: builder.query({
      query: (id) => `products/${id}`,
    }),

    // get product by category
     getProductByCategory: builder.query({
      query: (cat) => `products/category/${cat}`,
    }), 

    // search product 
      getProductBySearch: builder.query({
      query: (search) => `products/search/${search}`,
    }),


  }),
})

export const { useGetProductsQuery, useGetProductQuery, useGetProductByCategoryQuery, useGetProductBySearchQuery, useLazyGetProductBySearchQuery } = productApi
