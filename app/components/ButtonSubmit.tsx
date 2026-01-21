type ButtonSubmitProps = {
  button?: string;
};

const ButtonSubmit = (props: ButtonSubmitProps) => {
  return (
    <div className="md:text-xs">
      <p className="my-1">Atau</p>
      <button className="box">
        <img className="inline" src="/google.png" alt="google" />
        {props.button || "Daftar dengan Google"}
      </button>
    </div>
  );
};
export default ButtonSubmit;
