import HttpError from "../helpers/HttpError.js";
import validateContactId from "../helpers/validateContactId.js";
import {
  addContact,
  getContactById,
  listContacts,
  removeContact,
  updateContact as updateContactById,
  updateStatusContact as updateStatusContactById,
} from "../services/contactsServices.js";
import {
  createContactSchema,
  favoriteContactSchema,
  updateContactSchema,
} from "../schemas/contactsSchemas.js";

export const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await listContacts();
    res.status(200).json(contacts);
  } catch (error) {
    next(error);
  }
};

export const getOneContact = async (req, res, next) => {
  try {
    const contactId = validateContactId(req.params.id);
    const contact = await getContactById(contactId);

    if (!contact) {
      throw HttpError(404, "Not found");
    }

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
};

export const deleteContact = async (req, res, next) => {
  try {
    const contactId = validateContactId(req.params.id);
    const contact = await removeContact(contactId);

    if (!contact) {
      throw HttpError(404, "Not found");
    }

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
};

export const createContact = async (req, res, next) => {
  try {
    const { error } = createContactSchema.validate(req.body);

    if (error) {
      throw HttpError(400, error.message);
    }

    const contact = await addContact(req.body);
    res.status(201).json(contact);
  } catch (error) {
    next(error);
  }
};

export const updateContact = async (req, res, next) => {
  try {
    const contactId = validateContactId(req.params.id);

    if (Object.keys(req.body).length === 0) {
      throw HttpError(400, "Body must have at least one field");
    }

    const { error } = updateContactSchema.validate(req.body);

    if (error) {
      throw HttpError(400, error.message);
    }

    const contact = await updateContactById(contactId, req.body);

    if (!contact) {
      throw HttpError(404, "Not found");
    }

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
};

export const updateFavoriteContact = async (req, res, next) => {
  try {
    const contactId = validateContactId(req.params.contactId);
    const { error } = favoriteContactSchema.validate(req.body);

    if (error) {
      throw HttpError(400, error.message);
    }

    const contact = await updateStatusContactById(contactId, req.body);

    if (!contact) {
      throw HttpError(404, "Not found");
    }

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
};
