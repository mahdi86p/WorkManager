import {
  useGetTodosQuery,
  useCreateTodoMutation,
  // useLazySearchTodosQuery
} from "../../services/todosApi";

const useTodo = () => {
  const [createTodo] = useCreateTodoMutation();

  const { data: todos, isLoading, isError } = useGetTodosQuery({ skip: "" });

  return {
    createTodo,

    todos,
    isLoading,
    isError,
  };
};

export default useTodo;
