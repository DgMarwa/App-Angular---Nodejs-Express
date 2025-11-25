import { Component, OnInit } from '@angular/core';
import { AppareilService } from '../services/appareil';

@Component({
  selector: 'app-appareil-dashboard',
  standalone: false,
  templateUrl: './appareil-dashboard.html',
  styleUrl: './appareil-dashboard.css',
})
export class AppareilDashboard implements OnInit {
  appareilList: any[] = [];
  isAllOn: boolean = false;

  constructor(private appareilService: AppareilService) {}

  ngOnInit() {
    this.appareilList = this.appareilService.appareilList;
    setTimeout(() => {
      this.isAllOn = true;
    }, 4000);
  }

  onAllumer() {
    console.log('Allumer tous les appareils');
    this.appareilService.switchOnAll();
  }

  onEteindre() {
    if (confirm("Etes-vous sûr de vouloir éteindre tous vos appareils ?")) {
      this.appareilService.switchOffAll();
    }
  }
}
