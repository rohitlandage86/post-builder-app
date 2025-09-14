import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [FormsModule,RouterLink],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {
  userText: string = '';
  address: string = '';
  posTextX: number = 50; // initial text position (left)0
  posTextY: number = 15; // initial text position (top)
  posAddressX: number = 120; // initial Address position (left)
  posAddressY: number = 15; // initial Address position (top)
  moveUp() { this.posTextY -= 5; }
  moveDown() { this.posTextY += 5; }
  moveLeft() { this.posTextX -= 5; }
  moveRight() { this.posTextX += 5; }
}
