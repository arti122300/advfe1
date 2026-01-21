"use client";
import { UseFindUser } from "../hooks/UseFindUser";
import styles from "@/app/page.module.css";
import Submit from "../components/Submit";

export default function ForgotPasswordPage() {
  const { form, handleSearch, isLoading, errorMessage } = UseFindUser();

  return (
    <div className={styles.bodylog}>
      <div className={styles.container}>
        <Submit h1="" p="Masukkan username Anda untuk mereset kata sandi" />

        <form onSubmit={handleSearch}>
          <label className="text-sm mt-3">
            Username
            <input
              className="box text-xs"
              type="text"
              {...form.register("username")}
              placeholder="Username"
            />
            {form.formState.errors.username && (
              <span>{form.formState.errors.username.message}</span>
            )}
            {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
          </label>

          <button
            type="submit"
            className="box-submit mb-3 cursor-pointer"
            disabled={isLoading}
          >
            {isLoading ? "Mencari..." : "Lanjut"}
          </button>
        </form>
      </div>
    </div>
  );
}
