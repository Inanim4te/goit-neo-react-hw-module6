import css from "./Contact.module.css";
import { BsFillTelephoneFill, BsFillPersonFill } from "react-icons/bs";

export default function Contact({ name, number, id, deleteContact }) {
  return (
    <div className={css.contact}>
      <div>
        <div className={css.dataWrap}>
          <BsFillPersonFill />
          <p>{name}</p>
        </div>
        <div className={css.dataWrap}>
          <BsFillTelephoneFill />
          <p>{number}</p>
        </div>
      </div>
      <button className={css.button} onClick={() => deleteContact(id)}>
        Delete
      </button>
    </div>
  );
}
