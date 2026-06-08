import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {RegisterRequest } from '../models/register-request';


@Injectable({
  providedIn: 'root'
  })
export class UserService{

  private apiUrl = 'http://localhost:8080/api/users/register';

  constructor(private http:HttpClient){}

    register(request: RegisterRequest): Observable<any> {
        return this.http.post(this.apiUrl, request);

        }

  }
