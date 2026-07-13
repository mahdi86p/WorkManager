import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
// createApi : create Api slice
// fetchBaseQuery : fetch on rtkQuery

export interface TodoItem {
    id: string;
    todo: string;
    status: string;
}

// todosApi : create All todos Api
export const todosApi = createApi({
    reducerPath: "todosApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3001",
    }),

    // on every Todos Update get Todos again.

    endpoints: (build) => ({
        getTodos: build.query<TodoItem[], void>({
            query: () => "/todos"
        }),

        createTodo: build.mutation<TodoItem, TodoItem>({
            query: (todoData) => ({
                url: "todos",
                method: "POST",
                body: todoData,
            }),

            async onQueryStarted(todoData, { dispatch, queryFulfilled }) {
                const patchResult = dispatch(
                    todosApi.util.updateQueryData("getTodos", undefined, (draft) => {
                        draft.push(todoData)
                    })
                )

                try {
                    await queryFulfilled;
                } catch {
                    patchResult.undo();
                }
            }
        }),

        updateTodo: build.mutation<TodoItem, TodoItem>({
            query: (todoItem) => ({
                url: `todos/${todoItem.id}`,
                method: "PUT",
                body: todoItem,
            }),
            async onQueryStarted(todoItem, { dispatch, queryFulfilled }) {
                const patchResult = dispatch(
                    todosApi.util.updateQueryData('getTodos', undefined, (draft) => {
                        const item = draft.find((todo) => todo.id === todoItem.id);
                        if (item) {
                            item.todo = todoItem.todo;
                            item.status = todoItem.status;
                        }
                    }),
                )
                try {
                    await queryFulfilled
                } catch {
                    patchResult.undo()
                }
            },
        }),

        deleteTodo: build.mutation<void, string>({
            query: (id) => ({
                url: `todos/${id}`,
                method: "DELETE"
            }),
            async onQueryStarted(id, { dispatch, queryFulfilled }) {
                const patchResult = dispatch(
                    todosApi.util.updateQueryData("getTodos", undefined, (draft) => {
                        const index = draft.findIndex((item) => item.id === id);
                        if (index !== -1) {
                            draft.splice(index, 1);
                        }
                    })
                );

                try {
                    await queryFulfilled;
                } catch {
                    patchResult.undo();
                }
            },
        })
    })
})

export const {
    useGetTodosQuery,
    useCreateTodoMutation,
    useUpdateTodoMutation,
    useDeleteTodoMutation,
} = todosApi;