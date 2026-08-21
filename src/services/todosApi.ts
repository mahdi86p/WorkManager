import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { TodoItem } from "../types";

export const todosApi = createApi({
    reducerPath: "todosApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001"
    }),

    tagTypes: ["Todos"],

    endpoints: (builder) => ({
        getTodo: builder.query({
            query: (id) => `/todos/${id}`
        }),

        // get all todos by query
        getTodos: builder.query({
            query: () => "/todos",
            providesTags: ["Todos"],
        }),

        searchTodos: builder.query({
            query: (text) => `/todos?q=${text}`
        }),

        createTodo: builder.mutation({
            query: (todo) => ({
                url: "todos",
                method: "POST",
                body: todo
            }),

            invalidatesTags: ["Todos"]
            // باطل کردن برچسب برای گرفتن مجدد داده ها
        }),

        // update todo by todo id
        updateTodo: builder.mutation<TodoItem, TodoItem>({
            query: (todo) => ({
                url: `todos/${todo.id}`,
                method: "PUT",
                body: todo,
            }),

            invalidatesTags: ["Todos"]
            // باطل کردن برچسب برای گرفتن مجدد داده ها
        }),

        deleteTodo: builder.mutation({
            query: (id) => ({
                url: `todos/${id}`,
                method: "DELETE"
            }),
            invalidatesTags: ["Todos"]
        })
    })
})

export const {
    useGetTodoQuery,
    useLazyGetTodoQuery,
    useGetTodosQuery,
    useCreateTodoMutation,
    useUpdateTodoMutation,
    useDeleteTodoMutation
} = todosApi;