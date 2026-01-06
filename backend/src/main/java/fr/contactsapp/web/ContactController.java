package fr.contactsapp.web;

import fr.contactsapp.entities.Contact;
import fr.contactsapp.service.AuthService;
import fr.contactsapp.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
public class ContactController {
    @Autowired
    private ContactService contactService;

    @Autowired
    private AuthService authService;

    @GetMapping("contacts")
    public List<Contact> allContacts() {
        return contactService.getAllContacts();
    }

    @GetMapping("contact/{id}")
    public Contact oneContactById(@PathVariable Long id) {
        return contactService.getOneContactById(id);
    }

    @PostMapping("contacts")
    public Contact newContact(@RequestBody Contact contact) {
        return contactService.createNewContact(contact);
    }

    @PutMapping("contacts")
    public Contact updateContact(@RequestBody Contact contact) {
        return contactService.editContact(contact);
    }

    @DeleteMapping("contact/{id}")
    public void deleteContact(@PathVariable Long id) {
        contactService.deleteContact(id);
    }
}
