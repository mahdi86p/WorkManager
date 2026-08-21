import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"


export const profileApi = createApi({
    reducerPath: "profileApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001"
    }),

    tagTypes: ["Profile"],

    endpoints: (builder) => ({
        getProfile: builder.query({
            query: (userId) => `/profiles?userId=${userId}`,
            providesTags: ["Profile"]
        }),

        createProfile: builder.mutation({
            query: (person) => ({
                url: "profiles",
                method: "POST",
                body: person
            }),

            invalidatesTags: ["Profile"]
        }),

        updateProfile: builder.mutation({
            query: (person) => ({
                url: `profiles/${person.id}`,
                method: "PUT",
                body: person
            }),
            invalidatesTags: ["Profile"]
        }),
    })
})

export const {
    useGetProfileQuery,
    useCreateProfileMutation,
    useUpdateProfileMutation,
} = profileApi;