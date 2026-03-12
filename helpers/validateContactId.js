import HttpError from "./HttpError.js";
import { contactIdSchema } from "../schemas/contactsSchemas.js";

const validateContactId = (contactId) => {
  const { error, value } = contactIdSchema.validate(contactId);

  if (error) {
    throw HttpError(400, "Invalid contact id");
  }

  return value;
};

export default validateContactId;
