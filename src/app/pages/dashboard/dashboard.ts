import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { VehicleService } from '../../service/vehicle/vehicle';
import { Vehicle } from '../../Model/interface/vehicle.model';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard {
  vehicles = signal<Vehicle[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  userName = signal('Guest');

  constructor(private vehicleService: VehicleService) {
    this.userName.set(localStorage.getItem('userName') || 'Guest');
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.loading.set(true);
    this.error.set(null);

    this.vehicleService.getAllVehicles().subscribe({
      next: (data: Vehicle[]) => {
        this.vehicles.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Unable to fetch vehicle list. Please check the API or your network.');
        this.loading.set(false);
      },
    });
  }

  book(vehicle: Vehicle): void {
    window.alert(`Booking initiated for ${vehicle.vehicleName} (${vehicle.vehicleModel}).`);
  }
}

