import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, firstValueFrom, map, Observable, of, switchMap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    public baseUrl = 'http://localhost:8080';
    public isLoggedIn = false;
    public username = "";

    constructor(private http: HttpClient) { }

    login(credentials: { username: string, password: string }): Observable<any> {
        const formData = new URLSearchParams();
        formData.set('username', credentials.username);
        formData.set('password', credentials.password);

        return this.http.post(`${this.baseUrl}/login`, formData.toString(), {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            withCredentials: true
        });
    }

    //Pour stocker le token JWT dans le local storage
    setToken(token: string): void {
        localStorage.setItem('access-token', token);
    }

    //Pour récupérer le token JWT du local storage
    getToken(): string | null {
        return localStorage.getItem('access-token');
    }

    // Retourne l'id de l'utilisateur connecté
    async getUserId(token: string): Promise<number | null> {
        try {
            const headers = new HttpHeaders({
                'Authorization': `Bearer ${token ?? ""}`,
            });

            const response: any = await firstValueFrom(this.http.get(`${this.baseUrl}/user/${localStorage.getItem("username")}/id`, { headers }));
            return response.id; // Assurez-vous que la réponse contient bien un champ `id`
        } catch (error) {
            console.error("Erreur lors de la récupération de l'ID utilisateur :", error);
            return null;
        }
    }

    checkStatus(token: string | null, credentials: { username: string, password: string }): Observable<boolean> {
        console.log("checkStatus - Vérification du token en cours...");

        if (!token) {
            console.log("checkStatus - Aucun token trouvé, retour de false immédiatement.");
            this.isLoggedIn = false;
            return of(false); // On arrête immédiatement ici
        }

        return this.verifyToken(token).pipe(
            switchMap(isValid => {
                console.log(`checkStatus - Résultat de verifyToken : ${isValid}`);

                if (isValid) {
                    console.log("checkStatus - Token valide, retour de true");
                    return of(true);
                } else {
                    console.log("checkStatus - Token invalide, tentative de renouvellement...");
                    return this.renewToken(credentials);
                }
            })
        );
    }

    verifyToken(token: string): Observable<boolean> {
        console.log(`verifyToken - Token reçu : ${token}`);

        const headers = new HttpHeaders({
            'Authorization': `Bearer ${token ?? ""}`,
        });

        return this.http.get(`${this.baseUrl}/infos`, { headers }).pipe(
            map(() => {
                console.log("verifyToken - Token valide !");
                this.isLoggedIn = true;
                return true;
            }),
            catchError(err => {
                console.error("verifyToken - Erreur détectée, token invalide :", err);
                return of(false);
            })
        );
    }

    renewToken(credentials: { username: string, password: string }): Observable<boolean> {
        console.log("renewToken - Tentative de connexion avec les credentials", credentials);

        return this.login(credentials).pipe(
            map(response => {
                if (response && response.token) {
                    console.log("renewToken - Nouveau token reçu, mise à jour...");
                    this.setToken(response.token);
                    this.isLoggedIn = true;
                    return true;
                }
                console.log("renewToken - Pas de token reçu, échec du renouvellement.");
                this.isLoggedIn = false;
                return false;
            }),
            catchError(err => {
                console.error("renewToken - Erreur lors du renouvellement :", err);
                this.isLoggedIn = false;
                return of(false);
            })
        );
    }

    //Pour supprimer le token JWT du local storage
    removeToken(): void {
        localStorage.removeItem('access-token');
    }

    isAuthenticated(): boolean {
        return this.isLoggedIn || !!this.getToken();
    }
}
