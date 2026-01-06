import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ContactService } from '../../services/contact.service';
import { Contact } from '../../models/contact.model';
import { AuthService } from 'src/app/services/auth.service';
import { CategoryService } from 'src/app/services/category.service';
import { Category } from 'src/app/models/category.model';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
    contacts: Contact[] = [];
    filteredContacts: Contact[] = [];
    searchQuery: string = '';
    isLoggedIn: boolean = false;
    categories: Category[];
    selectedCategory: Category = null;
    @Input() categoriesLengths = new Array();

    constructor(private contactService: ContactService, private router: Router, public auth: AuthService, private categoryService: CategoryService) { }

    async ngOnInit() {
        this.auth.checkStatus(localStorage.getItem("access-token"), { username: localStorage.getItem("username"), password: localStorage.getItem("password") }).subscribe({
            next: (status) => {
                if (status == true)
                    this.isLoggedIn = true;
            },
            error: (err) => {
                console.table(err);
            },
            complete: () => {
                this.fetchContacts();
            }
        });
    }

    async fetchContacts() {
        (await this.categoryService.getCategories(localStorage.getItem("username"))).subscribe({
            next: (categories) => { this.categories = categories; },
            error: (err) => { console.table(err); },
            complete: () => {
            }
        })

        // Récupère les contacts depuis le service
        this.contactService.getContacts().subscribe({
            next: (contacts) => { this.contacts = contacts; this.filteredContacts = this.contacts; },
            error: (err) => { console.error(err) },
            complete: () => {
                if (this.auth.isLoggedIn && this.categories) {
                    this.categories.forEach(c => {
                        if (!this.categoriesLengths[c.name]) this.categoriesLengths[c.name] = new Array();
                        this.categoriesLengths[c.name] = this.contacts.filter(k => k.category == c.id).length
                    })
                    console.table(this.categoriesLengths)
                }
            }
        });

        this.filteredContacts = this.contacts;
    }

    // Méthode pour filtrer les contacts selon la recherche
    filterContacts(searchQuery: string, category: string) {
      if (!searchQuery)        console.log('------' + searchQuery)
      else console.log('+++++' + searchQuery)
        if (!searchQuery && category === 'Tous') {
    filterContacts(searchQuery: string, category: Category) {
        this.selectedCategory = category;

        if (!searchQuery && this.selectedCategory === null) {
            this.filteredContacts = this.contacts;
        } else {
            this.filteredContacts = this.contacts.filter(contact => {
                let matchesCategory = this.selectedCategory === null || contact.category === this.selectedCategory.id;
                let matchesSearch = contact.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    contact.lastName.toLowerCase().includes(searchQuery.toLowerCase());
                return matchesCategory && matchesSearch;
            });
        }
    }


    // Méthode pour naviguer vers contact
    goToDetail(contactId: number) {
        this.router.navigate(['/contact-detail', contactId]);
    }
}
