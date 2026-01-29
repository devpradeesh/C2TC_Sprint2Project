import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OwnerService } from '../../services/owner.service';
import { ShopOwner } from '../../models/shop-owner.model';

@Component({
  selector: 'app-add-owner',
  standalone: true,
  imports: [NgIf, FormsModule, RouterLink],
  templateUrl: './add-owner.component.html',
  styleUrls: ['./add-owner.component.css']
})
export class AddOwnerComponent {
  shopOwner: ShopOwner = {
    shopOwnerId: 0,
    ownerName: '',
    shopName: ''
  };
  errorMessage: string = '';

  constructor(
    private ownerService: OwnerService,
    private router: Router
  ) { }

  onSubmit(): void {
    this.ownerService.addShopOwner(this.shopOwner).subscribe({
      next: (response) => {
        console.log('Shop owner added successfully:', response);
        this.router.navigate(['/view-owners']);
      },
      error: (err) => {
        this.errorMessage = 'Error adding shop owner: ' + err.message;
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/view-owners']);
  }
}