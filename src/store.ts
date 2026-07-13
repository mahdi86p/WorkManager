import { configureStore } from "@reduxjs/toolkit";

import { todosApi } from "./services/todosApi";
import { historyApi } from "./services/historyApi"

export const store = configureStore({
    reducer: {
        [todosApi.reducerPath]: todosApi.reducer,
        [historyApi.reducerPath]: historyApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            todosApi.middleware,
            historyApi.middleware,
        ),
})