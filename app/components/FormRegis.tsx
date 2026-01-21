"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "@/app/page.module.css";
import { UseRegis } from "../hooks/UseRegis";

const FormRegis = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const router = useRouter();
  const { form, handleSubmit } = UseRegis();
  return (
    <form onSubmit={form.handleSubmit(handleSubmit)}>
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
            alt="toggle-password"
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

      <label className="text-sm mt-3">
        Konfirmasi kata sandi
        <div style={{ position: "relative" }}>
          <input
            className="box text-xs"
            type={showRepeatPassword ? "text" : "password"}
            {...form.register("repeatPassword")}
            placeholder="Masukkan kata sandi"
            required
          />
          <img
            src={showRepeatPassword ? "/eye.png" : "/hide.png"}
            alt="toggle-repeat-password"
            onClick={() => setShowRepeatPassword(!showRepeatPassword)}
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
          {form.formState.errors.repeatPassword?.message}
        </span>
      </label>

      <div className="text-sm my-1 md:text-xs">
        Sudah punya akun?
        <a
          className={styles.klik}
          onClick={() => router.push("/login")}
          style={{ cursor: "pointer" }}
        >
          Masuk
        </a>
      </div>

      <div className="text-center text-sm md:text-xs">
        <button type="submit" className="box-submit">
          Daftar
        </button>
      </div>
    </form>
  );
};

export default FormRegis;
