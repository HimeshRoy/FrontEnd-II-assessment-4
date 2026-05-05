import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import Explanation from "./pages/Explanation";
import PageNot from "./pages/PageNot";
import Layout from "./components/Layout";

// Explanations are written in ./page/Explanation.jsx file...

const App = () => {
  return (
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="*" element={<PageNot />} />
          <Route index element={<Home />} />
          <Route exect path="explanation" element={<Explanation />} />
        </Route>
      </Routes>
  );
};

export default App;
