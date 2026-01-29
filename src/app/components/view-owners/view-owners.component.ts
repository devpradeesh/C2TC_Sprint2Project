import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OwnerService } from '../../services/owner.service';
import { ShopOwner } from '../../models/shop-owner.model';

@Component({
  selector: 'app-view-owners',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink],
  templateUrl: './view-owners.component.html',
  styleUrls: ['./view-owners.component.css']
})
export class ViewOwnersComponent implements OnInit {
  shopOwners: ShopOwner[] = [];
  errorMessage: string = '';

  constructor(
    private ownerService: OwnerService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadShopOwners();
  }

  loadShopOwners(): void {
    this.ownerService.getAllShopOwners().subscribe({
      next: (data) => {
        this.shopOwners = data;
      },
      error: (err) => {
        this.errorMessage = 'Error loading shop owners: ' + err.message;
      }
    });
  }

  deleteShopOwner(id: number): void {
    if (confirm('Are you sure you want to delete this shop owner?')) {
      this.ownerService.deleteShopOwner(id).subscribe({
        next: () => {
          this.loadShopOwners(); // Refresh the list
        },
        error: (err) => {
          this.errorMessage = 'Error deleting shop owner: ' + err.message;
        }
      });
    }
  }

  editShopOwner(id: number): void {
    this.router.navigate(['/update-owner', id]);
  }
}