import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiResponse, user } from "../pages/shared/models/Employee";
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})

export class EmployeeService {

  private apiUrl = "http://localhost:3003/user";

  constructor(private http: HttpClient) {}

   getUsers(): Observable<ApiResponse<user[]>> {
    return this.http.get<ApiResponse<user[]>>(this.apiUrl);           
  }

  getUserById(id: string): Observable<ApiResponse<user>> {
    return this.http.get<ApiResponse<user>>(`${this.apiUrl}/${id}`);        
  }

  createUser(user: user): Observable<ApiResponse<user[]>> {
      return this.http.post<ApiResponse<user[]>>(`${this.apiUrl}/add`, user);     
    }

  updateUserById(id: string,user: any): Observable<ApiResponse<user>> {
    return this.http.patch<ApiResponse<user>>(`${this.apiUrl}/${id}`, user);  
  }

  deleteUserById(id: string): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}`);
  }

}
  