import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Category } from '../../models/category.model';
import { CategoryService } from 'src/app/services/category.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {
  categories: Category[] = [];
  imagePreview: string;
  newCategory: string = '';

  constructor(private router: Router, private categoryService: CategoryService, private authService: AuthService) { }

  async ngOnInit(): Promise<void> {
    try {
      (await this.categoryService.getCategories(localStorage.getItem("username"))).subscribe({
        next: (categories) => {
          this.categories = categories;
        },
        error: (err) => { console.table(err); },
        complete: () => { }
      });
    } catch (error) {
      console.error("Erreur lors de la récupération des catégories :", error);
    }
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  addCategory() {
    if (this.newCategory.trim()) {
      const newCategory = {
        id: null,
        name: this.newCategory.trim(),
        owner: localStorage.getItem("username")
      };

      this.categoryService.postCategory(newCategory).subscribe({
        complete: () => {
          this.router.navigateByUrl("/categories");
        }
      });
    }
  }

  removeCategory(category: Category) {
    this.categoryService.deleteCategory(category).subscribe({
      complete: () => {
        this.router.navigateByUrl("/categories");
      }
    });
  }

  modifyCategory(category: Category) {
    this.categoryService.putCategory(category).subscribe({
      complete: () => {
        this.router.navigateByUrl("/categories");
      }
    });
  }
}