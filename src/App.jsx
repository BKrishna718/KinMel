import "./App.css";
import { Routes, Route } from "react-router";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import SingleProductView from "./pages/ProductView";
import Add from "./pages/AddProduct";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/category/:cat" element={<Home />} />
        <Route path="/product/:id" element={<SingleProductView />} />
        <Route path="/add" element={<Add />} />
        <Route path="/login" element={<Login />} />
      </Route>
    </Routes>
  );
}

export default App;
