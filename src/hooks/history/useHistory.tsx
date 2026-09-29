// جدا سازی منطق کد با hook

import {
  useCreateHistoryMutation,
  useLazyGetHistoriesByDescriptionQuery,
} from "../../services/historiesApi";

const useHistory = () => {
  const [createHistory] = useCreateHistoryMutation();

  const [fetchHistories, { data: history, isLoading, isError }] =
    useLazyGetHistoriesByDescriptionQuery();

  return {
    createHistory,
    fetchHistories,
    history,
    isLoading,
    isError,
  };
};

export default useHistory;
