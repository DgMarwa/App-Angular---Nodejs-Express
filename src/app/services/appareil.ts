import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AppareilService {
  appareilList = [
    { name: "Machine à laver", status: "Eteint" },
    { name: "Tv", status: "Allumé" },
    { name: "Climatiseur", status: "Eteint" },
    { name: "PC", status: "Allumé" },
    { name: "Micro onde", status: "Eteint" },
    { name: "Four", status: "Allumé" },
    { name: "Aspirateur", status: "Eteint" },
  ];

  switchOnAll() {
    for (let appareil of this.appareilList) {
      appareil.status = 'Allumé';
    }
  }

  switchOffAll() {
    for (let appareil of this.appareilList) {
      appareil.status = 'Eteint';
    }
  }

  switchOneOn(index: number) {
    this.appareilList[index].status = 'Allumé';
  }

  switchOneOff(index: number) {
    this.appareilList[index].status = 'Eteint';
  }

  getAppareilById(id: number) {
    return this.appareilList[id];
  }
}
