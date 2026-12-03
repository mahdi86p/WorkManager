import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { TodoItem } from "../types/types";
import { TagTypes } from "../Resource/TagTypes";

export const todosApi = createApi({
    reducerPath: "todosApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001"
    }),

    tagTypes: [TagTypes.Todos],

    endpoints: (builder) => ({
        getTodo: builder.query<TodoItem, string | undefined>({
            query: (id) => `/todos/${id}`,
        }),

        // get all todos by query
        getTodos: builder.query<TodoItem[], unknown>({
            query: () => "/todos",
            providesTags: [TagTypes.Todos],
        }),

        searchTodos: builder.query<TodoItem[], string>({
            query: (text) => `/todos?q=${text}`,
        }),

        createTodo: builder.mutation<TodoItem, TodoItem>({
            query: (todo) => ({
                url: "todos",
                method: "POST",
                body: todo
            }),

            invalidatesTags: [TagTypes.Todos]
            // باطل کردن برچسب برای گرفتن مجدد داده ها
        }),

        // update todo by todo id
        updateTodo: builder.mutation<TodoItem, TodoItem>({
            query: (todo) => ({
                url: `todos/${todo.id}`,
                method: "PUT",
                body: todo
            }),

            invalidatesTags: [TagTypes.Todos]
            // باطل کردن برچسب برای گرفتن مجدد داده ها
        }),

        deleteTodo: builder.mutation<TodoItem, string>({
            query: (id) => ({
                url: `todos/${id}`,
                method: "DELETE"
            }),
            invalidatesTags: [TagTypes.Todos]
        })
    })
})

export const {
    useGetTodoQuery,
    useLazyGetTodoQuery,
    useGetTodosQuery,
    useLazySearchTodosQuery,
    useCreateTodoMutation,
    useUpdateTodoMutation,
    useDeleteTodoMutation
} = todosApi;