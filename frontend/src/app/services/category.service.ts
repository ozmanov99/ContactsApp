import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Contact } from '../models/contact.model';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private authService: AuthService, private http: HttpClient) { }

  async getCategories(user: string) {
    if (this.authService.isLoggedIn) {
      if (!user) {
        console.error("Impossible de récupérer l'ID utilisateur.");
        return of(null);
      }

      const headers = new HttpHeaders({
        'Authorization': 'Bearer ' + this.authService.getToken()
      });

      return this.http.get<Category[]>(`${this.authService.baseUrl}/user/${user}/categories`, { headers });
    } else {
      return of(null);
    }
  }

  public putCategory(category: Category) {
    const token = this.authService.getToken();

    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + token,  // Supposons que ton token est stocké dans this.token
    });

    const category_ = {
      ...category,
      ownerId: this.authService.getUserId(token)
    }

    return this.http.put<Category>(`${this.authService.baseUrl}/categories`, category, { headers });
  }

  public postCategory(category: Category) {
    const token = this.authService.getToken();

    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + token,  // Supposons que ton token est stocké dans this.token
    });

    const category_ = {
      ...category,
      ownerId: this.authService.getUserId(token)
    }

    return this.http.post<Category>(`${this.authService.baseUrl}/categories`, category, { headers });
  }

  deleteCategory(category: Category): Observable<void> {
    return this.http.delete<void>(`${this.authService.baseUrl}/categories/${category.id}`);
  }
}
