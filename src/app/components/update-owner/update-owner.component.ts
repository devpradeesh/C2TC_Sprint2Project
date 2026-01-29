import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OwnerService } from '../../services/owner.service';
import { ShopOwner } from '../../models/shop-owner.model';

@Component({
  selector: 'app-update-owner',
  standalone: true,
  imports: [NgIf, FormsModule, RouterLink],
  templateUrl: './update-owner.component.html',
  styleUrls: ['./update-owner.component.css']
})
export class UpdateOwnerComponent implements OnInit {
  shopOwnerId: number = 0;
  shopOwner: ShopOwner = {
    shopOwnerId: 0,
    ownerName: '',
    shopName: ''
  };
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ownerService: OwnerService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.shopOwnerId = params['id'];
      this.loadShopOwner(this.shopOwnerId);
    });
  }

  loadShopOwner(id: number): void {
    this.ownerService.getShopOwnerById(id).subscribe({
      next: (data) => {
        this.shopOwner = data;
      },
      error: (err) => {
        this.errorMessage = 'Error loading shop owner: ' + err.message;
      }
    });
  }

  onSubmit(): void {
    this.ownerService.updateShopOwner(this.shopOwnerId, this.shopOwner).subscribe({
      next: (response) => {
        console.log('Shop owner updated successfully:', response);
        this.router.navigate(['/view-owners']);
      },
      error: (err) => {
        this.errorMessage = 'Error updating shop owner: ' + err.message;
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/view-owners']);
  }
}