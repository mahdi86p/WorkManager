interface HistoryItem {
    desc: string
    from?: string
    to?: string
    work: string
}

interface TodoItem {
    id: string;
    todo: string;
    status: string;
    description?: string;
    priority?: string;
    deadLine?: string;
}


export type {
    HistoryItem,
    TodoItem
}