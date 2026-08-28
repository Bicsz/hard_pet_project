import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router";
import React, { lazy } from "react";
import { Test } from "./pages/test";

const PetsComponent = lazy(() => import("./pages/Pets"));
const UserComponent = lazy(() => import("./pages/UserInfo"));
const StoreComponent = lazy(() => import("./pages/Store"));
const AccordionForms = lazy(() => import("./pages/AccordionForms"));

//TODO: если делать ПРы то тогда удобнее смотреть код

export const App = () => {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/user-info">User Info</Link>
        {" | "}
        <Link to="/pets">Pets</Link>
        {" | "}
        <Link to="/store">Store</Link>
        {" | "}
        <Link to="/accordion">Accordion</Link>
      </nav>
      <Test></Test>
      <Routes>
        <Route path="/" element={<Navigate to="/user-info" replace />} />
        <Route path="/user-info" element={<UserComponent />} />
        <Route path="/pets" element={<PetsComponent />} />
        <Route path="/store" element={<StoreComponent />} />
        <Route path="/accordion" element={<AccordionForms />} />
      </Routes>
    </BrowserRouter>
  );
};
