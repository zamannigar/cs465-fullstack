import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCardComponent {

  @Input() trip!: Trip;
  @Output() tripDeleted = new EventEmitter<void>();

  constructor(
    private tripDataService: TripDataService,
    private authenticationService: AuthenticationService
  ) { }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  public deleteTrip(): void {
    if (!this.isLoggedIn()) {
      return;
    }

    if (confirm(`Are you sure you want to delete ${this.trip.name}?`)) {
      this.tripDataService.deleteTrip(this.trip.code).subscribe({
        next: () => {
          this.tripDeleted.emit();
        },
        error: (err) => {
          alert(err.error?.message || 'Error deleting trip.');
        }
      });
    }
  }
}
