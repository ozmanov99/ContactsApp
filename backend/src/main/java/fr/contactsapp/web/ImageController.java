package fr.contactsapp.web;

import fr.contactsapp.entities.Contact;
import fr.contactsapp.service.AuthService;
import fr.contactsapp.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Map;
import java.util.UUID;

@CrossOrigin("*")
@RestController
public class ImageController {
    private static final String UPLOAD_DIR = "uploads/";

    @Autowired
    private ContactService contactService;

    @Autowired
    private AuthService authService;

    @PostMapping("/upload")
    public ResponseEntity<?> uploadImage(@RequestParam("image") MultipartFile file,
                                         @RequestParam("contactId") Long contactId) {
        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body("Le fichier est vide.");
            }

            // Vérifier si le contact existe
            Contact contact = contactService.getOneContactById(contactId);
            if (contact == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Contact non trouvé.");
            }

            // Générer un nom de fichier unique
            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get(UPLOAD_DIR + fileName);

            // Sauvegarde de l'image sur le serveur
            Files.createDirectories(filePath.getParent());
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            // Mettre à jour l'image du contact
            contact.setImg(fileName);
            contactService.editContact(contact);

            // Retourner la réponse avec le chemin du fichier
            return ResponseEntity.ok(Map.of("filePath", fileName));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Erreur lors de l'upload de l'image.");
        }
    }

    @GetMapping("/uploads/{fileName}")
    public ResponseEntity<byte[]> getImage(@PathVariable String fileName) {
        try {
            // Construire le chemin du fichier
            Path imagePath = Paths.get(UPLOAD_DIR + fileName);

            // Vérifier si le fichier existe
            if (!Files.exists(imagePath)) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
            }

            // Lire le fichier en bytes
            byte[] imageBytes = Files.readAllBytes(imagePath);

            // Déterminer le Content-Type
            String contentType = Files.probeContentType(imagePath);
            if (contentType == null) {
                contentType = "application/octet-stream"; // Type par défaut si inconnu
            }

            // Retourner l'image avec le bon Content-Type
            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .body(imageBytes);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
}
