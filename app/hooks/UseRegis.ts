"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Axios } from "../services/Axios";
import { useMutation } from "@tanstack/react-query";

const formRegisSchema = z
  .object({
    username: z.string().min(3, "Username minimal 3 karakter"),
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

type userData = z.infer<typeof formRegisSchema>;

export const UseRegis = () => {
  const router = useRouter();
  const form = useForm<userData>({
    resolver: zodResolver(formRegisSchema),
  });

  const mutation = useMutation({
    mutationFn: async (data: userData) => {
      let users: any[] = [];
      return await Axios.post("/users", {
        username: data.username,
        password: data.password,
      });
    },
    onSuccess: () => {
      form.reset();
      alert("Pendaftaran berhasil!");
      setTimeout(() => {
        router.push("/login");
      }, 1000);
    },
    onError: (error: any) => {
      const errorMessage =
        error instanceof Error ? error.message : "Terjadi kesalahan";
      alert(errorMessage);
    },
  });

  const handleSubmit = form.handleSubmit((data) => {
    mutation.mutate(data);
  });

  return {
    form,
    handleSubmit,
    mutation,
  };
};
