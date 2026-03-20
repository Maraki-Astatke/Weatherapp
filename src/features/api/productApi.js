import {fetchBaseQuery, createApi} from "@reduxjs/toolkit/query/react"

export const productApi = createApi({
    reducerPath:"productApi",
    baseQuery : fetchBaseQuery({
        baseUrl: "https://jsonplaceholder.typicode.com"
    }),
    tagTypes:["products"],
    endpoints: (builder) => ({
       getProducts :  builder.query({
        query :() => "posts",
        providesTags: ["product"]
       }),
       deleteProduct: builder.mutation({
        query:(id) =>({
            url: `posts/${id}`,
            method: `DELETE`
        }),
        invalidatesTags:["product"]
       })
    })
})

export const {useGetProductsQuery, useDeleteProductMutation} = productApi;

