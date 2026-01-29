import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/view-owners', pathMatch: 'full' },
  { path: 'view-owners', loadComponent: () => import('./components/view-owners/view-owners.component').then(m => m.ViewOwnersComponent) },
  { path: 'add-owner', loadComponent: () => import('./components/add-owner/add-owner.component').then(m => m.AddOwnerComponent) },
  { path: 'update-owner/:id', loadComponent: () => import('./components/update-owner/update-owner.component').then(m => m.UpdateOwnerComponent) },
  { path: '**', redirectTo: '/view-owners', pathMatch: 'full' }
];