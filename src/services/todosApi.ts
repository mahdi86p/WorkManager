import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
// createApi : create Api slice
// fetchBaseQuery : fetch on rtkQuery

import type { TodoItem } from "../types";

// todosApi : create All todos Api
export const todosApi = createApi({
    reducerPath: "todosApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001",
    }),
    // json address

    tagTypes: ["Todos"],
    // برای ابطال داده های قدیمی

    endpoints: (build) => ({
        getTodo: build.query<TodoItem, string>({
            query: (id) => `todos/${id}`
        }),
        // گرفتن یک تودو با آیدی با کویری و خواندن اطلاعات

        getTodos: build.query<TodoItem[], void>({
            query: () => "/todos",
            providesTags: ["Todos"],
        }),
        // گرفتن همه تودو ها

        createTodo: build.mutation<TodoItem, TodoItem>({
            query: (todoData) => ({
                url: "todos",
                method: "POST",
                body: todoData,
            }),
            invalidatesTags: ["Todos"],
        }),
        // ساخت تودو و دوباره گرفتن اطلاعات با invalidatesTags

        updateTodo: build.mutation<TodoItem, TodoItem>({
            query: (todoItem) => ({
                url: `todos/${todoItem.id}`,
                method: "PUT",
                body: todoItem,
            }),
            invalidatesTags: ["Todos"]
        }),
        // دو اطلاعات اولی خروجی سرور دومی تودوی ویرایش شده
        // آپدیت تودو و دوباره گرفتن اطلاعات با invalidatesTags

        deleteTodo: build.mutation<void, string>({
            query: (id) => ({
                url: `todos/${id}`,
                method: "DELETE"
            }),
            invalidatesTags: ["Todos"]
        })

        // حذف تودو با id 
        // حذف تودو و دوباره گرفتن اطلاعات با invalidatesTags
    })
})

export const {
    useGetTodoQuery,
    useGetTodosQuery,
    useCreateTodoMutation,
    useUpdateTodoMutation,
    useDeleteTodoMutation,
} = todosApi;