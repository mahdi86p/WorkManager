import { configureStore } from "@reduxjs/toolkit";

import { todosApi } from "./services/todosApi";
import { historyApi } from "./services/historyApi"
import { notesApi } from "./services/noteApi";

export const store = configureStore({
    reducer: {
        [todosApi.reducerPath]: todosApi.reducer,
        [historyApi.reducerPath]: historyApi.reducer,
        [notesApi.reducerPath]: notesApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            todosApi.middleware,
            historyApi.middleware,
            notesApi.middleware,
        ),
})