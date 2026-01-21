import { useMutation } from "@tanstack/react-query";
import { Axios } from "../services/Axios";
import { useRouter } from "next/navigation";

export const UseLogout = () => {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async () => {
      const userId = localStorage.getItem("activeUserId");

      if (!userId) {
        throw new Error("Sesi tidak ditemukan");
      }
      return await Axios.delete(`/users/${userId}`);
    },
    onSuccess: () => {
      localStorage.removeItem("activeUserId");
      alert("Berhasil keluar dan menghapus data.");
      router.push("/login");
    },
    onError: (error: any) => {
      alert(error.message || "Gagal keluar akun");
    },
  });

  return {
    handleLogout: () => mutation.mutate(),
    isLoading: mutation.isPending,
  };
};
