import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { TagTypes } from "../Resource/TagTypes";
import type { NoteItemType } from "../types/NoteItemTypes";

export const notesApi = createApi({
    reducerPath: "notesApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001"
    }),

    tagTypes: [TagTypes.Notes],

    endpoints: (builder) => ({
        // get all notes by query
        getNotes: builder.query<NoteItemType[], string | undefined>({
            query: (todoId) => `/notes?todoId=${todoId}`,
            providesTags: [TagTypes.Notes]
        }),

        // create note by POST 
        createNote: builder.mutation<NoteItemType, NoteItemType>({
            query: (note) => ({
                url: "/notes",
                method: "POST",
                body: note
            }),

            invalidatesTags: [TagTypes.Notes]
        }),

        // update one note
        updateNote: builder.mutation<NoteItemType, NoteItemType>({
            query: (note) => ({
                url: `notes/${note.id}`,
                method: "PUT",
                body: note
            }),
            invalidatesTags: [TagTypes.Notes]
        }),

        // remove note
        removeNote: builder.mutation<void, string>({
            query: (id) => ({
                url: `notes/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: [TagTypes.Notes]
        })
    })
})

export const {
    useGetNotesQuery,
    useCreateNoteMutation,
    useUpdateNoteMutation,
    useRemoveNoteMutation
} = notesApi;
