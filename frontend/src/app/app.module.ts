import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RouterModule, Routes } from '@angular/router';

// Pages & Components
import { HomeComponent } from './pages/home/home.component';
import { SearchBarComponent } from './pages/search-bar/search-bar.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LoginComponent } from './pages/login/login.component';
import { HttpClientModule } from '@angular/common/http';
import { AuthService } from './services/auth.service';
import { ContactDetailComponent } from './pages/contact-detail/contact-detail.component';
import { LogoutComponent } from './pages/logout/logout.component';
import { CategoryComponent } from './pages/category/category.component';

const routes: Routes = [
  { path: 'category/:id', component: CategoryComponent },
  // other routes...
];

@NgModule({
    declarations: [
        AppComponent,
        HomeComponent,
        SearchBarComponent,
        ContactComponent,
        LoginComponent,
        ContactDetailComponent,
        LogoutComponent,
        CategoryComponent,
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        FormsModule,
        HttpClientModule,
        ReactiveFormsModule,
        RouterModule.forRoot(routes),
    ],
    providers: [AuthService],
    bootstrap: [AppComponent]
})
export class AppModule { }
