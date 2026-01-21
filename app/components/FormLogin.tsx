"use client";

import styles from "@/app/page.module.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { UseLogin } from "../hooks/UseLogin";

function FormLogin() {
  const { handleLogin, message, form, isSuccess } = UseLogin();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form onSubmit={form.handleSubmit(handleLogin)}>
      <label className="text-sm mt-3">
        Username
        <input
          className="box text-xs"
          type="text"
          {...form.register("username")}
          placeholder="Masukkan username"
          required
        />
        <span className="text-red-500">
          {form.formState.errors.username?.message}
        </span>
      </label>

      <label className="text-sm mt-3">
        Kata sandi
        <div style={{ position: "relative" }}>
          <input
            className="box text-xs"
            type={showPassword ? "text" : "password"}
            {...form.register("password")}
            placeholder="Masukkan kata sandi"
            required
          />
          <img
            src={showPassword ? "/eye.png" : "/hide.png"}
            alt="show-password"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              width: "20px",
              height: "20px",
            }}
          />
        </div>
        <span className="text-red-500">
          {form.formState.errors.password?.message}
        </span>
      </label>

      {message && (
        <div
          className={`text-sm p-2 rounded mt-3 ${
            isSuccess ? "text-green-500" : "text-red-500"
          }`}
        >
          {message}
        </div>
      )}
      <div className="text-sm flex justify-between my-1 md:text-xs">
        <span>
          Belum punya akun?{" "}
          <a
            className={styles.klik}
            onClick={() => router.push("/register")}
            style={{ cursor: "pointer" }}
          >
            Daftar
          </a>
        </span>
        <a
          onClick={() => router.push("/findUser")}
          style={{ cursor: "pointer" }}
        >
          Lupa kata sandi?
        </a>
      </div>
      <div className="text-center text-sm md:text-xs">
        <button type="submit" className="box-submit mb-3 cursor-pointer">
          Masuk
        </button>
      </div>
    </form>
  );
}

export default FormLogin;
