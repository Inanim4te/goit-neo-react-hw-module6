import { createSlice } from "@reduxjs/toolkit";

export const selectContacts = (state) => state.contacts.items;

const contactsSlise = createSlice({
  name: "contacts",
  initialState: { items: [] },
  reducers: {
    addContact: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
    },
    deleteContact: {
      reducer(state, action) {
        state.items = state.items.filter(
          (contact) => contact.id !== action.payload,
        );
      },
    },
  },
});

export const { addContact, deleteContact } = contactsSlise.actions;
export const contactsReducer = contactsSlise.reducer;
