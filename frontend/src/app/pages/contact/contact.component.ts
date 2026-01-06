import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Contact } from 'src/app/models/contact.model';
import { ContactService } from 'src/app/services/contact.service';
import { HttpClient } from '@angular/common/http';
import { AuthService } from 'src/app/services/auth.service';
import { CategoryService } from 'src/app/services/category.service';
import { Category } from 'src/app/models/category.model';

@Component({
    selector: 'app-contact',
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.css']
})
export class ContactComponent {
    selectCategory(id: number) {
        this.newCategory = this.categories.filter(c => c.id == id)[0];
    }

    @ViewChild('fileInput') myDiv: ElementRef<HTMLElement>;
    @ViewChild('img') imgDiv: ElementRef<HTMLElement>;

    // Indique si on est en mode création (true) ou édition (false)
    isNewContact: boolean = true;

    // Contact actuel
    currentContact!: Contact;

    // Formulaire
    myForm!: FormGroup;
    selectedFile: any;
    contact: any;
    imagePreview: string = `${this.authService.baseUrl}/uploads/default.png`;
    categories: Category[] = []; // Initialize with existing categories if any
    newCategory: Category;

    constructor(private formBuilder: FormBuilder, private router: Router, private route: ActivatedRoute, private service: ContactService, private http: HttpClient, private authService: AuthService, private categoryService: CategoryService) {
    }

    async ngOnInit() {
        this.myForm = this.formBuilder.group({
            lastName: [''],
            firstName: [''],
            address: [''],
            phone: [''],
            email: [''],
            information: [''],
            img: [''],
            category: ['']
        });

        const contactId = this.route.snapshot.paramMap.get('id');

        if (contactId) {
            this.getContact(+contactId);
            this.isNewContact = false;
        }
        else {
            this.currentContact = new Contact(null, "", "", "", "", "", "", null, null);
        }

        (await this.categoryService.getCategories(localStorage.getItem("username"))).subscribe({
            next: (categories) => { this.categories = categories; this.newCategory = categories[0] },
            error: (err) => { console.table(err); },
            complete: () => { }
        })
    }

    getContact(contactId: number) {
        this.service.getContact(contactId).subscribe({
            next: (contact) => {
                this.currentContact = contact;
            },
            error: (err) => {
                console.error(err);
            },
            complete: () => {
                this.myForm.patchValue({
                    id: this.currentContact.id,
                    firstName: this.currentContact.firstName,
                    lastName: this.currentContact.lastName,
                    email: this.currentContact.email,
                    phone: this.currentContact.phone,
                    address: this.currentContact.address,
                    information: this.currentContact.information,
                    img: this.currentContact.img,
                    category: this.currentContact.category
                })

                // Mettre à jour l'aperçu de l'image
                if (this.currentContact.img) {
                    this.imagePreview = `${this.authService.baseUrl}/uploads/${this.currentContact.img}`;
                } else {
                    this.imagePreview = `${this.authService.baseUrl}/uploads/default.png`; // Image par défaut si aucune image
                }
            }
        })
    }

    onSaveContact(form: FormGroup) {
        if (form.valid) {
            const contact = {
                ...this.myForm.value
            };

            this.contact = contact;
            contact.category = this.newCategory.id;

            if (!this.isNewContact) {
                contact.id = this.currentContact.id;
                this.service.putContact(contact).subscribe({
                    next: () => { },
                    error: (err) => console.error(err),
                    complete: () => { this.uploadImage(contact.id); }
                })
            }
            else {
                this.service.postContact(contact).subscribe({
                    next: (data) => { contact.id = data.id },
                    error: (err) => console.error(err),
                    complete: () => { this.uploadImage(contact.id); }
                })
            }
        }
    }

    onDeleteContact() {
        this.service.deleteContact(this.currentContact).subscribe({
            next: () => { this.myForm.reset(); this.currentContact = null; },
            error: (err) => console.error(err),
            complete: () => { }
        });

        this.router.navigateByUrl("/home");
    }

    uploadImage(id: number) {
        if (this.selectedFile) {
            const formData = new FormData();
            formData.append('image', this.selectedFile, this.selectedFile.name);
            formData.append("contactId", id + "");

            this.http.post(`${this.authService.baseUrl}/upload`, formData).subscribe(response => {
                // Handle the response, e.g., update the contact's img
                if (this.contact) {
                    this.contact.img = response['filePath'];
                }

                this.router.navigateByUrl("/")
            });
        }
        else
            this.router.navigateByUrl("/");
    }

    onFileSelected(event: any) {
        const fileInput = event.target as HTMLInputElement;

        if (fileInput.files && fileInput.files.length > 0) {
            this.selectedFile = fileInput.files[0];

            const reader = new FileReader();
            reader.onload = () => {
                this.imagePreview = reader.result as string;
            };
            reader.readAsDataURL(this.selectedFile);
        }
    }

    triggerFalseClick() {
        let el: HTMLElement = this.myDiv.nativeElement;
        el.click();
    }

    goBack() {
        this.router.navigate(['/']);
    }
}
