import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-wheel',
  templateUrl: './wheel.component.html',
  styleUrls: ['./wheel.component.css'],
  imports: [FormsModule]
})
export class WheelComponent {
  @ViewChild('wheel') wheelRef!: ElementRef<HTMLDivElement>;
  inputNumber: number | null = null;
  errorMessage: string = '';

  rotateWheel() {
    if (!this.inputNumber || this.inputNumber < 1 || this.inputNumber > 10) {
      this.errorMessage = "აღნიშნული სექტორი ვერ მოიძებნა";
      return;
    }
    this.errorMessage = '';
    const degreePerSector = 36; 
    const targetDegree = 3600 + (this.inputNumber - 1) * degreePerSector;

    if (this.wheelRef) {
      this.wheelRef.nativeElement.style.transition = 'transform 3s ease-out';
      this.wheelRef.nativeElement.style.transform = `rotate(${targetDegree}deg)`;
    }
  }
}
