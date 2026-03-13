import Contact from "../models/Contact.js";

export const listContacts = async (owner) => {
  return await Contact.findAll({ where: { owner } });
};

export const getContactById = async (contactId, owner) => {
  return await Contact.findOne({ where: { id: contactId, owner } });
};

export const removeContact = async (contactId, owner) => {
  const contact = await Contact.findOne({ where: { id: contactId, owner } });

  if (!contact) {
    return null;
  }

  await contact.destroy();
  return contact;
};

export const addContact = async (payload) => {
  return await Contact.create(payload);
};

export const updateContact = async (contactId, owner, payload) => {
  const contact = await Contact.findOne({ where: { id: contactId, owner } });

  if (!contact) {
    return null;
  }

  await contact.update(payload);
  return contact;
};

export const updateStatusContact = async (contactId, owner, payload) => {
  const contact = await Contact.findOne({ where: { id: contactId, owner } });

  if (!contact) {
    return null;
  }

  await contact.update(payload);
  return contact;
};
