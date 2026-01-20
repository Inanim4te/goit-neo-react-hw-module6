import { useId } from "react";
import css from "./SearchBox.module.css";

export default function SearchBox({ filter, setFilter }) {
  const boxId = useId();

  return (
    <div className={css.wrap}>
      <label htmlFor={boxId}>Find contacts by name</label>
      <input
        className={css.input}
        id={boxId}
        type="text"
        value={filter}
        onChange={(evt) => setFilter(evt.target.value)}
      />
    </div>
  );
}
