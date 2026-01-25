import css from "./App.module.css";
import ContactList from "../ContactList/ContactList";
import SearchBox from "../SearchBox/SearchBox";
import ContactForm from "../ContactForm/ContactForm";
import { useSelector } from "react-redux";
import { selectContacts } from "../../redux/contactsSlice";

function App() {
  const contacts = useSelector(selectContacts);

  return (
    <div className={css.container}>
      <h1>Phonebook</h1>
      <ContactForm />
      <SearchBox />
      {contacts && <ContactList />}
    </div>
  );
}

export default App;
