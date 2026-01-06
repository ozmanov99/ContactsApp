package fr.contactsapp.entities;

import jakarta.persistence.*;
import lombok.ToString;

import java.io.Serializable;

@Entity @ToString
@Table(name = "T_category")
public class Category implements Serializable {
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String owner;

    // Constructeur par défaut
    public Category() {}

    // Constructeur avec paramètres
    public Category(Long id, String name, String owner) {
        this.id = id;
        this.name = name;
        this.owner = owner;
    }

    // Getters et Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner() {
        this.owner = owner;
    }
}