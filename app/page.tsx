"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import path from "path";

export default function Page(){

  return (
    <div>
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
