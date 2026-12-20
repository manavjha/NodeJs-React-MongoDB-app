import { useEffect, useState } from "react";
import "./App.css";
import Header from "./component/Header";
import Footer from "./component/Footer";
import { Route, Routes } from "react-router-dom";
import Course from "./component/course";
import Login from "./component/login";
import Home from "./component/home";
import Notfound from "./Notfound";
import Signup from "./component/Signup";


function App() {

  return (
    <>

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cource" element={<Course />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
    
      <Footer />
    </>
  );
}

export default App;
