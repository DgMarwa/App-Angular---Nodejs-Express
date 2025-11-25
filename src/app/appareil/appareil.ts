import { Component, Input } from '@angular/core';
import { AppareilService } from '../services/appareil';
import { Router } from '@angular/router';

@Component({
  selector: 'app-appareil',
  standalone: false,
  templateUrl: './appareil.html',
  styleUrl: './appareil.css',
})
export class Appareil {
  @Input() appareilName: string = '';
  @Input() appareilStatus: string = '';
  @Input() index: number = 0;

  constructor(private appareilService: AppareilService, private router: Router) {}

  getStatus() {
    return this.appareilStatus;
  }

  onSwitch() {
    if (this.appareilStatus === 'Allumé') {
      this.appareilService.switchOneOff(this.index);
    } else {
      this.appareilService.switchOneOn(this.index);
    }
  }

  onDetail() {
    this.router.navigate(['appareils', this.index]);
  }
}
