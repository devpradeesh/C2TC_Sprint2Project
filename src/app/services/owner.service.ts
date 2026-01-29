import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ShopOwner } from '../models/shop-owner.model';

@Injectable({
  providedIn: 'root'
})
export class OwnerService {
  private apiUrl = 'http://localhost:8080/shopowners';

  constructor(private http: HttpClient) { }

  getAllShopOwners(): Observable<ShopOwner[]> {
    return this.http.get<ShopOwner[]>(this.apiUrl);
  }

  getShopOwnerById(id: number): Observable<ShopOwner> {
    return this.http.get<ShopOwner>(`${this.apiUrl}/${id}`);
  }

  addShopOwner(owner: ShopOwner): Observable<ShopOwner> {
    return this.http.post<ShopOwner>(this.apiUrl, owner);
  }

  updateShopOwner(id: number, owner: ShopOwner): Observable<ShopOwner> {
    return this.http.put<ShopOwner>(`${this.apiUrl}/${id}`, owner);
  }

  deleteShopOwner(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}