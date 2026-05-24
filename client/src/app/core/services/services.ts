// src/app/core/services/user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User } from '../../shared/models/models';

@Injectable({ providedIn: 'root' })
export class UserService {
  private base = `${environment.apiBaseUrl}/users`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<{ data: User[]; total: number }> {
    return this.http.get<{ data: User[]; total: number }>(this.base);
  }

  getById(id: string): Observable<User> {
    return this.http.get<User>(`${this.base}/${id}`);
  }

  create(user: Partial<User> & { password: string }): Observable<User> {
    return this.http.post<User>(this.base, user);
  }

  update(id: string, user: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.base}/${id}`, user);
  }

  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.base}/${id}`);
  }
}

// src/app/core/services/records.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppRecord } from '../../shared/models/models';

@Injectable({ providedIn: 'root' })
export class RecordsService {
  private base = `${environment.apiBaseUrl}/records`;

  constructor(private http: HttpClient) {}

  getRecords(delay: number = environment.apiDelay, filters?: Record<string, string>): Observable<{ data: AppRecord[]; total: number; role: string }> {
    let params = new HttpParams().set('delay', delay.toString());
    if (filters) {
      Object.keys(filters).forEach(k => { if (filters[k]) params = params.set(k, filters[k]); });
    }
    return this.http.get<{ data: AppRecord[]; total: number; role: string }>(this.base, { params });
  }
}
