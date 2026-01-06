package fr.contactsapp.web;

import fr.contactsapp.dao.UserRepository;
import fr.contactsapp.entities.Contact;
import fr.contactsapp.service.AuthService;
import fr.contactsapp.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
public class UserController {
    @Autowired
    private UserRepository userRepository;

    @GetMapping("user/{username}/id")
    public Long userIdFromUsername(@PathVariable String username) {
        return userRepository.findByUsername(username).getId();
    }
}
