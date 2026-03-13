import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface UserLoginPayload {
  phone_Number: string;
  password: string;
}

export interface LoginResponse {
  status: string;
  message: string;
  data: {
    user_id: number;
    first_Name: string;
    last_Name: string;
    email: string;
    phone_Number: string;
    password?: string;
    gender: string;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
    role_Id: number;
  };
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://localhost:7168/api/Login';

  constructor(private http: HttpClient) {}

  userLogin(payload: UserLoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/UserLogin`, payload);
  }
}
