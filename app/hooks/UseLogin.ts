"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Axios } from "../services/Axios";
import { useMutation } from "@tanstack/react-query";

const formLoginSchema = z.object({
  username: z.string().min(3, "Masukkan username dengan benar"),
  password: z.string().min(8, "Masukkan kata sandi dengan benar"),
});

type UserData = z.infer<typeof formLoginSchema>;

export const UseLogin = () => {
  const router = useRouter();

  const form = useForm<UserData>({
    resolver: zodResolver(formLoginSchema),
    defaultValues: { username: "", password: "" },
  });

  const mutation = useMutation({
    mutationFn: async (data: UserData) => {
      const resp = await Axios.get("/users");
      const users = resp.data;

      const foundUser = users.find(
        (u: any) => u.username === data.username && u.password === data.password
      );

      if (!foundUser) {
        throw new Error("Username atau password salah");
      }

      return foundUser;
    },
    onSuccess: (result) => {
      if (result?.id) {
        localStorage.setItem("activeUserId", result.id);
      }
      form.reset();
      setTimeout(() => router.push("/"), 2000);
    },
  });

  const handleLogin = form.handleSubmit((data) => {
    mutation.mutate(data);
  });

  return {
    form,
    handleLogin,
    isLoading: mutation.isPending,
    isSuccess: mutation.isSuccess,
    message:
      mutation.error instanceof Error
        ? mutation.error.message
        : mutation.isSuccess
        ? "berhasil masuk!"
        : "",
  };
};
