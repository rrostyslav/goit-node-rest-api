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
    const contacts = await listContacts(req.user.id);
    res.status(200).json(contacts);
  } catch (error) {
    next(error);
  }
};

export const getOneContact = async (req, res, next) => {
  try {
    const contactId = validateContactId(req.params.id);
    const contact = await getContactById(contactId, req.user.id);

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
    const contact = await removeContact(contactId, req.user.id);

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

    const contact = await addContact({ ...req.body, owner: req.user.id });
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

    const contact = await updateContactById(contactId, req.user.id, req.body);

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

    const contact = await updateStatusContactById(
      contactId,
      req.user.id,
      req.body
    );

    if (!contact) {
      throw HttpError(404, "Not found");
    }

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
};
