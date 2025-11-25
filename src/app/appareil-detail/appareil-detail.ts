import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppareilService } from '../services/appareil';

@Component({
  selector: 'app-appareil-detail',
  standalone: false,
  templateUrl: './appareil-detail.html',
  styleUrl: './appareil-detail.css',
})
export class AppareilDetail implements OnInit {
  appareil: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private appareilService: AppareilService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.appareil = this.appareilService.getAppareilById(+id);
  }

  onBack() {
    this.router.navigate(['/appareils']);
  }
}
