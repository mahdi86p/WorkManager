import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const historiesApi = createApi({
    reducerPath: "historiesApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001"
    }),

    tagTypes: ["Histories"],

    endpoints: (build) => ({
        // get all Histories by query
        getHistories: build.query({
            query: () => "/histories",
            providesTags: ["Histories"]
        }),

        getHistoriesByDescription: build.query({
            query: ({ desc = "", work = "" }: { desc?: string; work?: string }) => {
                let url = `/histories?q=${encodeURIComponent(desc)}`;
                if (work) {
                    url += `&work=${encodeURIComponent(work)}`;
                }
                return url;
            },
            providesTags: ["Histories"]
        }),

        createHistory: build.mutation({
            query: (history) => ({
                url: "histories",
                method: "POST",
                body: history
            }),

            // باطل کردن تگ برای اجرای دوباره getHistories
            invalidatesTags: ["Histories"]
        })
    })
})

export const {
    useGetHistoriesQuery,
    useLazyGetHistoriesByDescriptionQuery,
    useCreateHistoryMutation
} = historiesApi;