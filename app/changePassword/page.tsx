"use client";

import Submit from "../components/Submit";
import { useState } from "react";
import { UseChangePassword } from "../hooks/UseChangePassword";
import styles from "@/app/page.module.css";
import { useSearchParams } from "next/navigation";

export default function ChangePassword() {
  const searchParams = useSearchParams();
  const userId = searchParams.get("id");

  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const { form, handleReset, isLoading, isSuccess, message } =
    UseChangePassword();

  if (!userId) {
    return (
      <div className={styles.bodylog}>
        <div className={styles.container}>
          <p className="text-center text-red-500">
            Sesi reset tidak ditemukan.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.bodylog}>
      <div className={styles.container}>
        <Submit h1="Ganti Password" p="Buat kata sandi baru untuk akun Anda" />

        <form onSubmit={handleReset}>
          <label className="text-sm mt-3 block">
            Kata sandi baru
            <div style={{ position: "relative" }}>
              <input
                className="box text-xs w-full"
                type={showPassword ? "text" : "password"}
                {...form.register("password")}
                placeholder="Masukkan kata sandi"
              />
              <img
                src={showPassword ? "/eye.png" : "/hide.png"}
                alt="toggle"
                onClick={() => setShowPassword(!showPassword)}
                style={eyeButtonStyle}
              />
            </div>
            <span className="text-red-500 text-[10px]">
              {form.formState.errors.password?.message}
            </span>
          </label>

          <label className="text-sm mt-3 block">
            Konfirmasi kata sandi
            <div style={{ position: "relative" }}>
              <input
                className="box text-xs w-full"
                type={showRepeatPassword ? "text" : "password"}
                {...form.register("repeatPassword")}
                placeholder="Ulangi kata sandi"
              />
              <img
                src={showRepeatPassword ? "/eye.png" : "/hide.png"}
                alt="toggle"
                onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                style={eyeButtonStyle}
              />
            </div>
            <span className="text-red-500 text-[10px]">
              {form.formState.errors.repeatPassword?.message}
            </span>
          </label>

          {message && (
            <p
              className={`text-center text-xs mt-4 ${isSuccess ? "text-green-500" : "text-red-500"}`}
            >
              {message}
            </p>
          )}

          <div className="text-center mt-6">
            <button
              type="submit"
              disabled={isLoading || isSuccess}
              className={`box-submit w-full ${isLoading || isSuccess ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
            >
              {isLoading
                ? "Memproses..."
                : isSuccess
                  ? "Berhasil!"
                  : "Simpan Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const eyeButtonStyle: React.CSSProperties = {
  position: "absolute",
  right: "10px",
  top: "50%",
  transform: "translateY(-50%)",
  cursor: "pointer",
  width: "18px",
  opacity: 0.7,
};
