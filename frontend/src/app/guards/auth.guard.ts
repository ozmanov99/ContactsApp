import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { catchError, map, Observable, of } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    constructor(private router: Router, private auth: AuthService) { }

    canActivate(): Observable<boolean> {
        const token = this.auth.getToken();
        const credentials = { username: localStorage.getItem("username"), password: localStorage.getItem("password") };

        return this.auth.checkStatus(token, credentials).pipe(
            map(isAuthenticated => {
                if (!isAuthenticated) {
                    console.log('Utilisateur non authentifié, redirection vers login...');
                    this.router.navigateByUrl('/login');
                }
                return isAuthenticated;
            }),
            catchError(error => {
                console.error('Erreur lors de l’authentification', error);
                this.router.navigateByUrl('/login');
                return of(false);
            })
        );
    }
}
