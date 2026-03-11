import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../Model/interface/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  
  private apiUrl = 'https://localhost:7168/api/User';

  constructor(private http: HttpClient) {}

  //Get all users
  getAllUsers(): Observable<User[]> {
    debugger;
    return this.http.get<User[]>(`${this.apiUrl}/GetAllUser`);
  }
  // CREATE USER
  createUser(user: User): Observable<User> {
    debugger;
    return this.http.post<User>(`${this.apiUrl}/AddUser`, user);
  }

  // UPDATE USER
  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/UpdateUser/${id}`, user);
  }

  // DELETE USER
  deleteUser(id: number) {
    return this.http.delete(`${this.apiUrl}/DeleteUser/${id}`);
  }
}
