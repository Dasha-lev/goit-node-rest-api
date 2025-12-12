import Contact from "../models/contacts.js";


export const getContacts = async (req, res) => {
  const contacts = await Contact.findAll({
    where: { owner: req.user.id },
  });

  res.json(contacts);
};


export const getContactById = async (req, res) => {
  const contact = await Contact.findOne({
    where: { id: req.params.id, owner: req.user.id },
  });

  if (!contact) return res.status(404).json({ message: "Not found" });

  res.json(contact);
};


export const createContact = async (req, res) => {
  const newContact = await Contact.create({
    ...req.body,
    owner: req.user.id,
  });

  res.status(201).json(newContact);
};


export const deleteContact = async (req, res) => {
  const deleted = await Contact.destroy({
    where: { id: req.params.id, owner: req.user.id },
  });

  if (!deleted) return res.status(404).json({ message: "Not found" });

  res.status(200).json({ message: "Contact deleted" });
};


export const updateContact = async (req, res) => {
  const [updatedRows] = await Contact.update(req.body, {
    where: { id: req.params.id, owner: req.user.id },
  });

  if (!updatedRows) return res.status(404).json({ message: "Not found" });

  const updated = await Contact.findByPk(req.params.id);
  res.json(updated);
};
