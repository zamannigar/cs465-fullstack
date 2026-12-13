import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {

  trip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  message = '';
  loaded = false;

  constructor(
    private tripDataService: TripDataService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('code');

    if (code) {
      this.tripDataService.getTrip(code).subscribe({
        next: (trips) => {
          if (trips.length > 0) {
            this.trip = trips[0];
            this.trip.start = this.trip.start.substring(0, 10);
            this.loaded = true;
          } else {
            this.message = 'Trip not found.';
          }
        },
        error: (error) => {
          this.message = 'Unable to retrieve trip.';
          console.error(error);
        }
      });
    }
  }

  onSubmit(): void {
    this.tripDataService.updateTrip(this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.message = 'Unable to update trip.';
        console.error(error);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
