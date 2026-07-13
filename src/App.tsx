import './App.css';
import { Routes, Route, BrowserRouter } from "react-router-dom";
import HomePage from "./pages/homePage/HomePage"
import HistoryPage from "./pages/historyPage/HistoryPage"
import { ThemeProvider } from '@mui/material/styles';
import theme from "./theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />}></Route>
          <Route path='/history' element={<HistoryPage />}></Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
