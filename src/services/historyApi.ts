import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export interface HistoryItem {
    desc: string
    from?: string
    to?: string
    work: string
}

export const historyApi = createApi({
    reducerPath: "historyApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001",
    }),
    tagTypes: ["History"],
    endpoints: (builder) => ({
        getHistory: builder.query<HistoryItem[], void>({
            query: () => "/history",
            providesTags: ["History"]
        }),
        // get history from server

        createHistory: builder.mutation<HistoryItem, HistoryItem>({
            query: (history) => ({
                url: "history",
                method: "POST",
                body: history
            }),
            invalidatesTags: ["History"]
        })
        // create history api
        // mutation for Create Update 
    })
})

export const {
    useCreateHistoryMutation,
    useGetHistoryQuery
} = historyApi;

// use create history with mutation
// use get history with query