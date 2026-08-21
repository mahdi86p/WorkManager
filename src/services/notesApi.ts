import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

type NoteItem = {
    id: number;
    noteId: string,
    noteMessage: string,
}

export const notesApi = createApi({
    reducerPath: "notesApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001"
    }),

    tagTypes: ["Notes"],

    endpoints: (builder) => ({
        // get all notes by query
        getNotes: builder.query<NoteItem[], number>({
            query: (todoId) => `/notes?todoId=${todoId}`,
            providesTags: ["Notes"]
        }),

        // create note by POST 
        createNote: builder.mutation<NoteItem, NoteItem>({
            query: (note) => ({
                url: "/notes",
                method: "POST",
                body: note
            }),

            invalidatesTags: ["Notes"]
        }),

        // update one note
        updateNote: builder.mutation<NoteItem, NoteItem>({
            query: (note) => ({
                url: `notes/${note.id}`,
                method: "PUT",
                body: note
            }),
            invalidatesTags: ["Notes"]
        }),

        // remove note
        removeNote: builder.mutation<void, string | number>({
            query: (id) => ({
                url: `notes/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Notes"]
        })
    })
})

export const {
    useGetNotesQuery,
    useCreateNoteMutation,
    useUpdateNoteMutation,
    useRemoveNoteMutation
} = notesApi;