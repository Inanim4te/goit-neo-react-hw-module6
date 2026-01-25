import { useId } from "react";
import css from "./SearchBox.module.css";
import { useDispatch, useSelector } from "react-redux";
import { changeFilter, selectFilter } from "../../redux/filtersSlice";

export default function SearchBox() {
  const boxId = useId();
  const filter = useSelector(selectFilter);
  const dispatch = useDispatch();

  return (
    <div className={css.wrap}>
      <label htmlFor={boxId}>Find contacts by name</label>
      <input
        className={css.input}
        id={boxId}
        type="text"
        value={filter}
        onChange={(evt) => dispatch(changeFilter(evt.target.value))}
      />
    </div>
  );
}
