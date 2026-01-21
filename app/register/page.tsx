import Submit from "../components/Submit";
import ButtonSubmit from "../components/ButtonSubmit";
import FormRegis from "../components/FormRegis";
import styles from "@/app/page.module.css";

export default function RegisterPage() {
  return (
    <div className={styles.bodylog}>
      <div className={styles.container}>
        <Submit h1="Daftar" p="Selamat datang" />
        <FormRegis />
        <div className="text-center md:text-xs">
          <ButtonSubmit />
        </div>
      </div>
    </div>
  );
}
