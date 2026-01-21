import Submit from "../components/Submit";
import ButtonSubmit from "../components/ButtonSubmit";
import styles from "@/app/page.module.css";
import FormLogin from "../components/FormLogin";

export default function RegisterPage() {
  return (
    <div className={styles.bodylog}>
      <div className={styles.container}>
        <Submit />
        <FormLogin />
        <div className="text-center md:text-xs">
          <ButtonSubmit button="Masuk dengan Google" />
        </div>
      </div>
    </div>
  );
}
