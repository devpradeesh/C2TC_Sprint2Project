# Shop Owner Management Frontend

This is an Angular 17+ frontend application for managing shop owners using standalone components. It connects to a Spring Boot backend API.

## Features

- View all shop owners in a table
- Add a new shop owner using a form
- Update an existing shop owner
- Delete a shop owner
- Uses Angular service to call REST APIs
- Implements routing between pages
- Utilizes standalone components architecture
- Uses FormsModule and HttpClientModule

## Prerequisites

- Node.js (version 18 or higher)
- Angular CLI (install globally with `npm install -g @angular/cli`)

## Installation

1. Make sure you have Node.js installed on your system
2. Install Angular CLI globally:
   ```
   npm install -g @angular/cli
   ```
3. Navigate to the project directory:
   ```
   cd shop-owner-frontend
   ```
4. Install dependencies:
   ```
   npm install
   ```

## Running the Application

1. Make sure your Spring Boot backend is running on `http://localhost:8080`
2. Start the Angular development server:
   ```
   ng serve
   ```
3. Open your browser and navigate to `http://localhost:4200`

## Backend API Details

The application connects to the backend at `http://localhost:8080/shopowners` with the following endpoints:

- GET `/shopowners` - Get all shop owners
- GET `/shopowners/{id}` - Get a specific shop owner by ID
- POST `/shopowners` - Add a new shop owner
- PUT `/shopowners/{id}` - Update an existing shop owner
- DELETE `/shopowners/{id}` - Delete a shop owner

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── view-owners/
│   │   ├── add-owner/
│   │   └── update-owner/
│   ├── services/
│   │   └── owner.service.ts
│   ├── models/
│   │   └── shop-owner.model.ts
│   ├── app.component.ts
│   └── app-routing.module.ts
```

## Components

- `ViewOwnersComponent`: Displays all shop owners in a table with edit/delete options (standalone component)
- `AddOwnerComponent`: Form for adding a new shop owner (standalone component)
- `UpdateOwnerComponent`: Form for updating an existing shop owner (standalone component)

## Service

- `OwnerService`: Handles all HTTP requests to the backend API (standalone injectable service)

## Models

- `ShopOwner`: Interface defining the shop owner entity with properties:
  - `shopOwnerId`: number
  - `ownerName`: string
  - `shopName`: string

## Architecture Changes for Angular 17+

- Removed NgModule-based architecture
- Converted all components to standalone components with `standalone: true`
- Used `bootstrapApplication` in main.ts instead of `platformBrowserDynamic().bootstrapModule()`
- Added imports array to each component with required directives/pipes
- Updated routing to use standalone bootstrapping with providers
- Updated dependencies to Angular 17+
- Updated TypeScript and zone.js versions