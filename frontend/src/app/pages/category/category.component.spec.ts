import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { CategoryComponent } from './category.component';

describe('CategoryComponent', () => {
  let component: CategoryComponent;
  let fixture: ComponentFixture<CategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CategoryComponent ],
      imports: [ FormsModule, RouterTestingModule ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize categories', () => {
    expect(component.categories.length).toBe(2);
    expect(component.categories[0].name).toBe('Pro');
    expect(component.categories[1].name).toBe('Perso');
  });

  it('should add a new category', () => {
    component.newCategory = 'Work';
    component.addCategory();
    expect(component.categories.length).toBe(3);
    expect(component.categories[2].name).toBe('Work');
  });

  it('should not add an empty category', () => {
    component.newCategory = '';
    component.addCategory();
    expect(component.categories.length).toBe(2);
  });

  it('should remove a category', () => {
    component.removeCategory(0);
    expect(component.categories.length).toBe(1);
    expect(component.categories[0].name).toBe('Perso');
  });
});
