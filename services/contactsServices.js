import { randomUUID } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const contactsPath = join(__dirname, "../db/contacts.json");

const readContacts = async () => {
  const data = await readFile(contactsPath, "utf-8");
  return JSON.parse(data);
};

const writeContacts = async (contacts) => {
  await writeFile(contactsPath, JSON.stringify(contacts, null, 2) + "\n");
};

export const listContacts = async () => {
  return await readContacts();
};

export const getContactById = async (contactId) => {
  const contacts = await readContacts();
  return contacts.find(({ id }) => id === contactId) ?? null;
};

export const removeContact = async (contactId) => {
  const contacts = await readContacts();
  const contactIndex = contacts.findIndex(({ id }) => id === contactId);

  if (contactIndex === -1) {
    return null;
  }

  const [removedContact] = contacts.splice(contactIndex, 1);
  await writeContacts(contacts);

  return removedContact;
};

export const addContact = async (payload) => {
  const contacts = await readContacts();
  const newContact = {
    id: randomUUID(),
    ...payload,
  };

  contacts.push(newContact);
  await writeContacts(contacts);

  return newContact;
};

export const updateContact = async (contactId, payload) => {
  const contacts = await readContacts();
  const contactIndex = contacts.findIndex(({ id }) => id === contactId);

  if (contactIndex === -1) {
    return null;
  }

  contacts[contactIndex] = {
    ...contacts[contactIndex],
    ...payload,
  };

  await writeContacts(contacts);

  return contacts[contactIndex];
};
