import { Injectable } from '@angular/core';
import { Contact } from '../models/contact.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root',
})
export class ContactService {
    deleteContact(contact: Contact): Observable<void> {
        return this.http.delete<void>(this.host + "/contact/" + contact.id);
    }

    constructor(private http: HttpClient, private authService: AuthService) { }

    private host = "http://localhost:8080";

    private dummyContacts: Contact[] = [
        { id: 1, firstName: 'Alik', lastName: 'OZMANOV', email: 'alik@hotmail.fr', phone: '0606060606', address: 'Rue de la paix', information: "", img: "", category: null },
        { id: 2, firstName: 'Rémi', lastName: 'ESTAQUE', email: 'remi@hotmail.fr', phone: '0612121212', address: 'Avenue des Champs', information: "", img: "", category: null },
        { id: 3, firstName: 'Nathalie', lastName: 'PASCAL', email: 'nathalie@hotmail.fr', phone: '0625252525', address: 'Boulevard Haussmann', information: "", img: "", category: null },
        { id: 4, firstName: 'Anthony', lastName: 'GONÇALVES', email: 'anthony@hotmail.fr', phone: '0636363636', address: 'Rue Lafayette', information: "", img: "", category: null },
    ];


    public getContacts() {
        if (this.authService.isLoggedIn) {
            const headers = new HttpHeaders({
                'Authorization': 'Bearer ' + this.authService.getToken(),
            });

            return this.http.get<Contact[]>(this.host + "/contacts", { headers })
        }
        else {
            return of(this.dummyContacts as Contact[]);
        }
    }

    public getContact(id: number) {
        if (this.authService.isLoggedIn) {
            const headers = new HttpHeaders({
                'Authorization': 'Bearer ' + this.authService.getToken(),  // Supposons que ton token est stocké dans this.token
            });

            return this.http.get<Contact>(this.host + "/contact/" + id, { headers });
        }
        else {
            const contact = this.dummyContacts.find(contact => contact.id === id);
            return of(contact as Contact);

        }
    }

    public putContact(contact: Contact) {
        const headers = new HttpHeaders({
            'Authorization': 'Bearer ' + this.authService.getToken(),  // Supposons que ton token est stocké dans this.token
        });

        return this.http.put<Contact>(this.host + "/contacts", contact, { headers });
    }

    public postContact(contact: Contact) {
        const headers = new HttpHeaders({
            'Authorization': 'Bearer ' + this.authService.getToken(),  // Supposons que ton token est stocké dans this.token
        });

        return this.http.post<Contact>(this.host + "/contacts", contact, { headers });
    }
}
