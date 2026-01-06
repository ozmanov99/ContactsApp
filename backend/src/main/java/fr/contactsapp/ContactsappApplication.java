package fr.contactsapp;

import fr.contactsapp.dao.CategoryRepository;
import fr.contactsapp.dao.UserRepository;
import fr.contactsapp.entities.Category;
import fr.contactsapp.entities.User;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class ContactsappApplication {

    public static void main(String[] args) {
        SpringApplication.run(ContactsappApplication.class, args);
    }

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepository, PasswordEncoder passwordEncoder, CategoryRepository categoryRepository) {
        return args -> {
//            User nath = userRepository.save(new User(null, "nath", passwordEncoder.encode("12345"), true));
//            User alik = userRepository.save(new User(null, "alik", passwordEncoder.encode("12345"), true));
//            User remi = userRepository.save(new User(null, "rémi", passwordEncoder.encode("12345"), true));
//            User antho = userRepository.save(new User(null, "antho", passwordEncoder.encode("12345"), true));
//
//            Category nathPro = categoryRepository.save((new Category(null, "Pro", nath.getUsername())));
//            Category nathPerso = categoryRepository.save((new Category(null, "Perso", nath.getUsername())));
//            Category alikPro = categoryRepository.save((new Category(null, "Pro", alik.getUsername())));
//            Category alikPerso = categoryRepository.save((new Category(null, "Perso", alik.getUsername())));
//            Category remiPro = categoryRepository.save((new Category(null, "Pro", remi.getUsername())));
//            Category remiPerso = categoryRepository.save((new Category(null, "Perso", remi.getUsername())));
//            Category anthoPro = categoryRepository.save((new Category(null, "Pro", antho.getUsername())));
//            Category anthoPerso = categoryRepository.save((new Category(null, "Perso", antho.getUsername())));
        };
    }
}
