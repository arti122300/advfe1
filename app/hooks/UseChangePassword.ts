"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Axios } from "../services/Axios";
import { useMutation } from "@tanstack/react-query";

const changePasswordSchema = z
  .object({
    password: z.string().min(8, "Kata sandi minimal 8 karakter"),
    repeatPassword: z.string(),
  })
  .superRefine((arg, ctx) => {
    if (arg.password !== arg.repeatPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Kata sandi tidak sesuai",
        path: ["repeatPassword"],
      });
    }
  });

type ChangePasswordData = z.infer<typeof changePasswordSchema>;

export const UseChangePassword = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const userId = searchParams.get("id");

  const form = useForm<ChangePasswordData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { password: "", repeatPassword: "" },
  });

  const mutation = useMutation({
    mutationFn: async (data: ChangePasswordData) => {
      if (!userId) throw new Error("User ID tidak ditemukan");
      const resp = await Axios.put(`/users/${userId}`, {
        password: data.password,
      });
      return resp.data;
    },
    onSuccess: () => {
      setTimeout(() => router.push("/login"), 2000);
    },
  });

  const handleReset = form.handleSubmit((data) => {
    if (!userId) {
      alert("Sesi tidak valid. Silakan ulangi proses lupa kata sandi.");
      return;
    }
    mutation.mutate(data);
  });

  return {
    form,
    handleReset,
    isLoading: mutation.isPending,
    isSuccess: mutation.isSuccess,
    message:
      mutation.error instanceof Error
        ? mutation.error.message
        : mutation.isSuccess
          ? "Kata sandi berhasil diubah! Mengalihkan ke halaman login..."
          : "",
  };
};
