import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Tooltip,
  Typography,
} from "@mui/material";
import { Cached, Info, Search } from "@mui/icons-material";
import { motion } from "motion/react";

import Header from "../../components/Header/Header";
// import { useGetHistoriesQuery } from "../../services/historiesApi"

// import { useEffect } from "react";
import Loading from "../../components/Loading/Loading";
import FormElement from "../../components/FormElement/FormElement";
import { useForm, FormProvider } from "react-hook-form";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import ErrorBoundary from "../../components/ErrorBoundary/ErrorBoundary";
import Resource from "../../Resource/Resource";
import useHistory from "../../hooks/history/useHistory";

type History = {
  desc: string;
  work: string;
};

// schemas
const historySchema = z.object({
  search_history: z.string(),

  search_history_crud: z.string(),
});

type SearchForm = z.infer<typeof historySchema>;
// استخراج شکل تایپ اسکریپتی و تعریف تایپ برای آن برای اعتبارسنجی و تایپ هماهنگ.

function HistoryPage() {
  const { fetchHistories, history, isLoading, isError } = useHistory();
  // get history from server

  const [isRotating, setIsRotating] = useState(false);

  const methods = useForm<SearchForm>({
    resolver: zodResolver(historySchema),
    defaultValues: {
      search_history: "",
      search_history_crud: "",
    },
  });

  const { handleSubmit, reset } = methods;

  const searchHistory = (formData: SearchForm) => {
    fetchHistories({
      desc: formData.search_history,
      work: formData.search_history_crud,
    });
  };

  return (
    <ErrorBoundary>
      <Header profileId="" />
      {/* state managment */}
      {isLoading && <Loading />}
      {isError && (
        <div className="flex h-screen w-full justify-center items-center absolute">
          خطا در دریافت داده از سرور
        </div>
      )}

      {/* بعدا درست شود */}
      <Tooltip title="پاک کردن اطلاعات فرم">
        <motion.div
          animate={{ rotate: isRotating ? 180 : 0 }}
          transition={{ duration: 0.5 }}
          className={`cursor-pointer absolute left-10 transition duration-500 ${isRotating ? "rotate-180" : ""}`}
          onClick={() => {
            reset({
              search_history: "",
              search_history_crud: "",
            });

            searchHistory({
              search_history: "",
              search_history_crud: "",
            });

            setIsRotating(true);

            setTimeout(() => {
              setIsRotating(false);
            }, 1500);
          }}
        >
          <Cached />
        </motion.div>
      </Tooltip>

      <FormProvider {...methods}>
        <form className="flex flex-col items-center justify-center max-w-100 mx-auto">
          <div className="grid grid-cols-3 p-2 gap-2">
            <FormElement
              fieldKey="search_history"
              name="search_history"
              type="text"
              label="توضیحات عملیات"
              formClass="col-span-2"
            />

            <FormElement
              fieldKey="search_history_crud"
              name="search_history_crud"
              type="select"
              label="عملیات"
              options={[
                { value: Resource.TRANSPORT },
                { value: Resource.EDIT },
                { value: Resource.ADD },
                { value: Resource.REMOVE },
              ]}
              formClass=""
            />
          </div>

          <Button
            type="submit"
            variant="contained"
            sx={{
              bgcolor: "black",
              width: "100%",
            }}
            endIcon={<Search />}
            onClick={handleSubmit(searchHistory)}
          >
            جستجوی تاریخچه
          </Button>
        </form>
      </FormProvider>

      <TableContainer component={Paper} className="shadow-lg p-5">
        <Table className="rounded-md">
          <TableHead className="bg-gray-100">
            <TableRow>
              <TableCell
                align="center"
                className="font-bold text-gray-700 w-[80%]"
              >
                توضیحات (Desc)
              </TableCell>
              <TableCell align="center" className="font-bold text-gray-700">
                عملیات (Work)
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {!history && !isLoading && (
              <TableRow>
                <TableCell
                  colSpan={2}
                  align="center"
                  sx={{
                    py: 2,
                  }}
                >
                  <Tooltip
                    title="برای نمایش اطلاعات تاریخچه روی دکمه جستجوی تاریخچه کلیک کنید."
                    className="flex items-center justify-center gap-5"
                  >
                    <Typography>
                      <Info />
                      تاریخچه کار ها
                    </Typography>
                  </Tooltip>
                </TableCell>
              </TableRow>
            )}
            {history?.length ? (
              history.map((item: History, index: number) => (
                <TableRow
                  key={index}
                  className="transition-colors hover:bg-gray-200"
                >
                  <TableCell>{item.desc}</TableCell>
                  <TableCell align="center" className={`font-mono`}>
                    {item.work}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow className="transition-colors hover:bg-gray-200">
                <TableCell align="center" className={`font-mono`}>
                  یافت نشد
                </TableCell>
                <TableCell align="center" className={`font-mono`}>
                  یافت نشد
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </ErrorBoundary>
  );
}

export default HistoryPage;
