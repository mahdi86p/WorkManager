import { useState } from "react";

import { Button, Box, Typography, TextField, Tooltip } from "@mui/material";

import { AddTask, Cached } from "@mui/icons-material";

import DatePickerImport from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

import type { HistoryItem, TodoItem } from "../../types/types";
import Resource from "../../Resource/Resource";

// import TodoColumn from "../../components/TodoBoxes/TodoBoxes";
import Header from "../../components/Header/Header";
import TodoBox from "../../components/TodoBoxes/TodoBox";
import TodoTable from "../../components/TodoTable/TodoTable";
import ErrorBoundary from "../../components/ErrorBoundary/ErrorBoundary";
import FormElement from "../../components/FormElement/FormElement";
import Loading from "../../components/Loading/Loading";
import Toast from "../../components/Toast/Toast";

import useHistory from "../../hooks/history/useHistory";

import { Controller, useForm, FormProvider } from "react-hook-form";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Typewriter from "typewriter-effect";
import { motion } from "motion/react";
import { toast } from "sonner";

import useTodo from "../../hooks/todo/useTodo";
import HomeSearchPanel from "../../components/HomeSearchPanel/HomeSearchPanel";
import ErrorInTakeInfo from "../../components/ErrorInTakeInfo/ErrorInTakeInfo";
import ToggleButtons from "../../components/ToggleButtons/ToggleButtons";
import Footer from "../../components/Footer/Footer";

const DatePicker =
  (DatePickerImport as unknown as { default?: typeof DatePickerImport })
    .default ?? DatePickerImport;

// (DatePickerImport as any).default ایمپورت کامپوننت دیت پیکر واقعی

// schemas
const todoSchema = z.object({
  todo: z
    .string()
    .trim()
    .min(3, "تودوی شما باید حداقل دارای سه حرف باشد")
    .max(20, "تودوی شما نمیتواند بالای بیست حرف داشته باشد")
    .regex(/^[آ-ی\s]+$/, "فقط حروف فارسی مجاز است"),
  // ^ = ابتدای رشته
  // s = white space
  // + = یک بار یا بیشتر
  // $ = انتهای رشته

  status: z.string(),

  description: z
    .string()
    .min(20, "توضیحات تودوی شما باید حداقل دارای 20 حرف باشد")
    .max(100, "تودوی شما نمیتواند بالای 100 حرف داشته باشد")
    .regex(/^[آ-ی\s]+$/, "فقط حروف فارسی مجاز است"),
  priority: z.string().optional(),

  deadLine: z.any().nullable().optional(),
});

type TodoForm = z.infer<typeof todoSchema>;
// استخراج شکل تایپ اسکریپتی و تعریف تایپ برای آن برای اعتبارسنجی و تایپ هماهنگ.

const HomePage = () => {
  const [toastMessage, ] = useState("");
  const [isRotating, setIsRotating] = useState(false);

  const methods = useForm<TodoForm>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      todo: "",
      description: "",
      status: "",
      priority: "",
      deadLine: null,
    },
  });

  const { handleSubmit, reset } = methods;

  const { createTodo, todos, isLoading, isError } = useTodo();

  const { createHistory } = useHistory();

  const [mode, setMode] = useState<"table" | "box">("box");
  // union type

  const status = [
    { value: Resource.UNDTERMINED },
    { value: Resource.COMPLETED },
    { value: Resource.IN_PROGRESS },
    { value: Resource.PENDING },
    { value: Resource.DONE },
  ];

  const priority = [
    { value: Resource.HIGH },
    { value: Resource.MEDIUM },
    { value: Resource.LOW },
  ];

  async function createNewTodo(data: TodoForm) {
    const newTodo: TodoItem = {
      id: crypto.randomUUID(),
      todo: data.todo,
      status: data.status || Resource.UNDTERMINED,
      description: data.description,
      priority: data.priority,
      // آیا ددلاین موجود و داخل ددلاین تابع فرمت وجود دارد؟
      deadLine:
        data.deadLine && typeof data.deadLine.format === "function"
          ? data.deadLine.format("YYYY/MM/DD")
          : data.deadLine,
    };

    await createTodo(newTodo).unwrap();
    await saveHistory(
      `تودوی ${newTodo.todo} با شناسه ${newTodo.id} و وضعیت ${newTodo.status} ایجاد شد.`,
      "add",
    );

    toast.success(`تودوی ${newTodo.todo} با وضعیت ${newTodo.status} ایجاد شد`);

    reset({
      todo: "",
      status: "",
      description: "",
      priority: "",
      deadLine: null,
    });

    setIsRotating(true);
    setTimeout(() => setIsRotating(false), 500);
  }

  async function saveHistory(desc: string, work: string) {
    const newHistoryItem: HistoryItem = {
      desc: desc,
      work: work,
    };

    await createHistory(newHistoryItem).unwrap();
  }

  return (
    <ErrorBoundary>
      <Header profileId={0} />
      <FormProvider {...methods}>
        <HomeSearchPanel />

        {toastMessage && <Toast />}
        {isLoading && <Loading />}
        {isError && <ErrorInTakeInfo />}

        {!isLoading && !isError && (
          <div className="relative">
            <div className="max-w-175 mx-auto">
              {/* Type with typewritter effect */}
              <Box
                sx={{
                  textAlign: "center",
                  my: 5,
                  display: "flex",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <Typography variant="h5">
                  <Typewriter
                    onInit={(typewriter) => {
                      typewriter
                        .typeString("سیستم مدیریت کار ها🧾")
                        .pauseFor(800)
                        .deleteAll()
                        .typeString(
                          "لیست کار های روزانه ات رو بساز و دنبال کن😊!",
                        )
                        .start();
                    }}
                    options={{
                      loop: false,
                    }}
                  />
                </Typography>
                <Tooltip title="پاک کردن اطلاعات فرم">
                  <motion.div
                    animate={{ rotate: isRotating ? 180 : 0 }}
                    transition={{ duration: 0.5 }}
                    className={`cursor-pointer absolute left-10 transition duration-500 ${isRotating ? "rotate-180" : ""}`}
                    onClick={() => {
                      reset({
                        todo: "",
                        status: "",
                        description: "",
                        priority: "",
                        deadLine: null,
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
              </Box>

              {/* Add new Todo Inputs */}
              <div className="grid grid-cols-3 gap-2 p-1 mx-auto">
                <FormElement
                  name="todo"
                  fieldKey="work"
                  type="text"
                  label="ساخت کار جدید"
                />

                <FormElement
                  name="description"
                  fieldKey="description"
                  formClass="col-span-2"
                  type="text"
                  label="توضیحات"
                />

                <FormElement
                  name="status"
                  fieldKey="status"
                  type="select"
                  label="وضعیت"
                  options={status}
                />

                <FormElement
                  name="priority"
                  fieldKey="priority"
                  type="select"
                  label="اولویت"
                  formClass="col-span-2"
                  options={priority}
                />

                <Controller
                  name="deadLine"
                  render={({ field, fieldState }) => (
                    <DatePicker
                      value={field.value || null}
                      onChange={field.onChange}
                      calendar={persian}
                      locale={persian_fa}
                      format="YYYY/MM/DD"
                      calendarPosition="bottom-right"
                      render={(
                        valueString: string,
                        openCalendar: () => void,
                      ) => (
                        <TextField
                          label="مهلت انجام"
                          value={valueString || ""}
                          onClick={openCalendar}
                          onFocus={openCalendar}
                          fullWidth
                          error={!!fieldState.error}
                          helperText={fieldState.error?.message}
                          onKeyDown={(e) => {
                            if (e.key == "Backspace") {
                              field.onChange("");
                            }
                          }}
                          slotProps={{
                            input: {
                              readOnly: true,
                            },
                          }}
                        />
                      )}
                    />
                  )}
                />

                <Button
                  className="col-span-3"
                  onClick={handleSubmit(createNewTodo)}
                  variant="contained" // outlined by default
                  endIcon={<AddTask />}
                  type="submit"
                  sx={{
                    py: 1.5,
                    borderRadius: 2,
                    fontSize: "1rem", // 16px
                    boxShadow: "0 4px 12px rgba(0,0,0,0)",
                    transition: "all .3s",
                    background: "black",
                    backdropFilter: "blur(10px)",

                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 20px gray",
                    },

                    "&:active": {
                      transform: "scale(0.98)",
                    },
                  }}
                >
                  ایجاد تودو
                </Button>
              </div>
            </div>

            <ToggleButtons mode={mode} setMode={setMode} />

            {mode === "box" ? (
              <div className="boxes">
                {status.map((todoStatus) => (
                  <TodoBox 
                    status={todoStatus.value} 
                    todos={todos} 
                  />
                ))}
              </div>
            ) : (
              <TodoTable
                status={[
                  Resource.DONE,
                  Resource.PENDING,
                  Resource.COMPLETED,
                  Resource.IN_PROGRESS,
                  Resource.UNDTERMINED,
                ]}
                todos={todos}
              />
            )}

            <Footer />
          </div>
        )}
      </FormProvider>
    </ErrorBoundary>
  );
};

export default HomePage;
