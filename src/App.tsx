import './App.css';
import { Routes, Route, BrowserRouter } from "react-router-dom";

import HomePage from "./pages/homePage/HomePage"
import HistoryPage from "./pages/historyPage/HistoryPage"
import TodoPage from './pages/todoPage/TodoPage';
import ProfilePage from './pages/profilepage/ProfilePage';
import Undefind from './pages/404/404';
import ForPracPage from './pages/forPrac/ForPrac';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache"
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';

const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

const theme = createTheme({
  typography: {
    // تنظیم فونت اصلی برای تمام کامپوننت‌ها
    fontFamily: 'vazir, Arial, sans-serif',
  },
  components: {
    // در صورت نیاز به سفارشی‌سازی خاص‌تر برای Inputها
    MuiTextField: {
      defaultProps: {
        // راست‌چین کردن پیش‌فرض اینپوت‌ها برای زبان فارسی
        dir: 'rtl',
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          // رنگ بردر در حالت عادی
          '& fieldset': {
            borderColor: '',
          },
          // رنگ بردر در حالت هاور
          '&:hover fieldset': {
            borderColor: '#000000',
          },
          // رنگ بردر در حالت فوکوس
          '&.Mui-focused fieldset': {
            borderColor: '#000000',
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            fontFamily: 'vazir, Arial, sans-serif',
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            fontFamily: 'vazir, Arial, sans-serif',
          },
        },
      },
    },
  }
});

function App() {
  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<HomePage />}></Route>
            <Route path='/history' element={<HistoryPage />}></Route>
            <Route path="/todos/:todoId" element={<TodoPage />}></Route>
            <Route path="/profile/:profileId" element={<ProfilePage />}></Route>
            <Route path="/forPrac" element={<ForPracPage />}></Route>
            <Route path='*' element={<Undefind />}></Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </CacheProvider>
  )
}

export default App
