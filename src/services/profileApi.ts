import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { UsersModel } from "../models/UsersModel";
import { TagTypes } from "../Resource/TagTypes";

export const profileApi = createApi({
    reducerPath: "profileApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001"
    }),

    tagTypes: [TagTypes.Profile],

    endpoints: (builder) => ({
        getProfile: builder.query({
            query: (userId) => `/profiles?userId=${userId}`,
            providesTags: [TagTypes.Profile]
        }),

        createProfile: builder.mutation<UsersModel , UsersModel>({
            query: (person) => ({
                url: "profiles",
                method: "POST",
                body: person
            }),

            invalidatesTags: [TagTypes.Profile]
        }),

        updateProfile: builder.mutation<UsersModel, UsersModel>({
            query: (person) => ({
                url: `/profiles?userId=${person.userId}`,
                method: "PUT",
                body: person
            }),

            invalidatesTags: [TagTypes.Profile]
        }),
    })
})

export const {
    useGetProfileQuery,
    useLazyGetProfileQuery,
    useCreateProfileMutation,
    useUpdateProfileMutation,
} = profileApi;