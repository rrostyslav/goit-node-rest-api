import Contact from "../models/Contact.js";

export const listContacts = async () => {
  return await Contact.findAll();
};

export const getContactById = async (contactId) => {
  return await Contact.findByPk(contactId);
};

export const removeContact = async (contactId) => {
  const contact = await Contact.findByPk(contactId);

  if (!contact) {
    return null;
  }

  await contact.destroy();
  return contact;
};

export const addContact = async (payload) => {
  return await Contact.create(payload);
};

export const updateContact = async (contactId, payload) => {
  const contact = await Contact.findByPk(contactId);

  if (!contact) {
    return null;
  }

  await contact.update(payload);
  return contact;
};

export const updateStatusContact = async (contactId, payload) => {
  const contact = await Contact.findByPk(contactId);

  if (!contact) {
    return null;
  }

  await contact.update(payload);
  return contact;
};
