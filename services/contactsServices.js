
import Contact from "../models/contact.js";

async function listContacts() {
  const contacts = await Contact.findAll();
  return contacts;
}

async function getContactById(contactId) {
  const contact = await Contact.findByPk(contactId);
  return contact; 
}

async function addContact(contactData) {
  const newContact = await Contact.create(contactData);
  return newContact;
}

async function removeContact(contactId) {
  const contact = await Contact.findByPk(contactId);
  if (!contact) {
    return null;
  }

  await contact.destroy();
  return contact;
}

async function updateContact(contactId, updatedData) {
  const contact = await Contact.findByPk(contactId);
  if (!contact) {
    return null;
  }

  await contact.update(updatedData);
  return contact;
}


async function updateStatusContact(contactId, body) {
  return updateContact(contactId, body);
}

export default {
  listContacts,
  getContactById,
  addContact,
  removeContact,
  updateContact,
  updateStatusContact,
};
