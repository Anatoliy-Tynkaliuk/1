import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Логін користувача (перевірка "фейкових" даних)
  login(username: string, password: string): boolean {
    if (username === 'Admin' && password === '12345') {
      localStorage.setItem('isLoggedIn', 'true');  // зберігаємо статус авторизації
      return true;
    } else {
      localStorage.setItem('isLoggedIn', 'false');
      return false;
    }
  }

  // Вихід користувача
  logout(): void {
    localStorage.removeItem('isLoggedIn');
  }

  // Перевірка, чи користувач авторизований
  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}
