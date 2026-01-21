"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Axios } from "../services/Axios";
import { useMutation } from "@tanstack/react-query";

const findUserSchema = z.object({
  username: z.string().min(3, "Masukkan username minimal 3 karakter"),
});

type FindUserData = z.infer<typeof findUserSchema>;

export const UseFindUser = () => {
  const router = useRouter();

  const form = useForm<FindUserData>({
    resolver: zodResolver(findUserSchema),
    defaultValues: { username: "" },
  });

  const mutation = useMutation({
    mutationFn: async (data: FindUserData) => {
      const resp = await Axios.get("/users");
      const users = resp.data;
      const foundUser = users.find((u: any) => u.username === data.username);

      if (!foundUser) {
        throw new Error("Username tidak ditemukan!");
      }
      return foundUser;
    },
    onSuccess: (foundUser) => {
      router.push(`/changePassword?id=${foundUser.id}`);
    },
  });

  const handleSearch = form.handleSubmit((data) => {
    mutation.mutate(data);
  });

  return {
    form,
    handleSearch,
    isLoading: mutation.isPending,
    errorMessage: mutation.error instanceof Error ? mutation.error.message : "",
  };
};
