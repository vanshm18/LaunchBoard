import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Leads from "./pages/Dashboard/Leads";
import DashboardLayout from "./components/Dashboard/DashboardLayout";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/dashboard/leads" element={<DashboardLayout><Leads /></DashboardLayout>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
