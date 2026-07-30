import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

type NoteItem = {
    todoId: string;
    noteId: string, 
    noteMessage: string,
}

export const notesApi = createApi({
    reducerPath: "notesApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001"
    }),

    tagTypes: ["Notes"],

    endpoints: (build) => ({
        getNotes: build.query<NoteItem[], void>({
            query: (todoId) => `/notes?todoId=${todoId}`,
            providesTags: ["Notes"],
        }),

        createNote: build.mutation<NoteItem , NoteItem>({
            query: (note) => ({
                url: `/notes`,
                method: "POST",
                body: note
            }),
            invalidatesTags: ["Notes"]
        })
    })
})


export const {
    useGetNotesQuery,
    useCreateNoteMutation
} = notesApi;