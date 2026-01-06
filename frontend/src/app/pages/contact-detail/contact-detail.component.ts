import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContactService } from '../../services/contact.service';
import { Contact } from '../../models/contact.model';
import { HttpClient } from '@angular/common/http';
import { AuthService } from 'src/app/services/auth.service';
import { Category } from 'src/app/models/category.model';
import { CategoryService } from 'src/app/services/category.service';

@Component({
    selector: 'app-contact-detail',
    templateUrl: './contact-detail.component.html',
    styleUrls: ['./contact-detail.component.css']
})
export class ContactDetailComponent implements OnInit {
    contact: Contact | undefined;
    selectedFile: File | null = null;
    imagePreview: string = 'uploads/default.png';
    @Input() categories: Category[];
    catName: string = "";

    constructor(private route: ActivatedRoute, private router: Router, private contactService: ContactService, private http: HttpClient, private authService: AuthService, private categoryService: CategoryService) { }

    async ngOnInit() {
        (await this.categoryService.getCategories(localStorage.getItem("username"))).subscribe({
            next: (categories) => { this.categories = categories; },
            error: (err) => { console.table(err); },
            complete: () => {
            }
        })

        const contactId = this.route.snapshot.paramMap.get('id');
        if (contactId) {
            this.contactService.getContact(+contactId).subscribe({
                next: (contact) => this.contact = contact,
                error: (err) => console.table(err),
                complete: () => {

                    // Mettre à jour l'aperçu de l'image
                    if (this.contact.img && this.authService.isLoggedIn) {
                        this.imagePreview = `${this.authService.baseUrl}/uploads/${this.contact.img}`;
                    } else {
                        this.imagePreview = `${this.authService.baseUrl}/uploads/default.png`; // Image par défaut si aucune image
                    }

                    // Code à optimiser plus tard
                    switch (this.contact.category) {
                        case 7:
                            this.catName = "Pro";
                            break;
                        case 8:
                            this.catName = "Perso";
                            break;
                    }
                }
            });
        }
    }

    goBack() {
        this.router.navigate(['/']); // Navigation vers l'accueil
    }
}
