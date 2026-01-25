import { useDispatch } from "react-redux";
import css from "./Contact.module.css";
import { BsFillTelephoneFill, BsFillPersonFill } from "react-icons/bs";
import { deleteContact } from "../../../redux/contactsSlice";

export default function Contact({ name, number, id }) {
  const dispatch = useDispatch();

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
      <button
        className={css.button}
        onClick={() => dispatch(deleteContact(id))}
      >
        Delete
      </button>
    </div>
  );
}
