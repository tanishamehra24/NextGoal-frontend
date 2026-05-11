import {Route, Routes, BrowserRouter, Navigate} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import CreateGoal from "./pages/CreateGoal";
import NextGoal from "./pages/NextGoal";
import EditGoal from "./pages/EditGoal";

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<CreateGoal />} />
          <Route path="/next" element={<NextGoal />} />
          <Route path="/goal/:id/edit" element={<EditGoal/>}/>
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Navigate to="/register" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
