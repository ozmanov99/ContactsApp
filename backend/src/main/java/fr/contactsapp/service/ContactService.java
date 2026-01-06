package fr.contactsapp.service;

import fr.contactsapp.dao.ContactRepository;
import fr.contactsapp.entities.Contact;
import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Primary
public class ContactService {
    private final ContactRepository contactRepository;

    public ContactService(ContactRepository contactRepository) {
        this.contactRepository = contactRepository;
    }

    // Récupère tous les contacts
    public List<Contact> getAllContacts() {
        return contactRepository.findAll();
    }

    // Récupère un contact via son id
    public Contact getOneContactById(long id) {
        return contactRepository.findById(id).isPresent() ? contactRepository.findById(id).get() : null;
    }

    // Crée un nouveau contact
    public Contact createNewContact(Contact contact) {
        return contactRepository.save(contact);
    }

    // Modifie un contact existant
    public Contact editContact(Contact contact) {
        return contactRepository.save(contact);
    }

    // Supprime un contact existant
    public void deleteContact(Long id) {
        contactRepository.deleteById(id);
    }
}
