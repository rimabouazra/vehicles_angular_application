import { Component, Input } from '@angular/core';
//import carsData from '../cars.json';
//import { ConfigService } from './config.service'; 
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

interface car {
  vehicleMake: string;
  vehicleModel: string;
  vehicleModelVersion: string;
  drivetrainPowerHP: number;
  performanceAcceleration: number; // Remove this line to eliminate the duplicate
  performanceTopspeed: number;
  rangeWLTP: number;
  rangeReal: number;
  chargeStandardPower: number;
  chargeStandardPhase: number;
  images: string[];
  vehicleMakeLogo: string[];
}


@Component({
  selector: 'app-modele-detail',
  templateUrl: './modele-detail.component.html',
  styleUrls: ['./modele-detail.component.scss']
})
export class ModeleDetailComponent {
  constructor() {}

  //cars:car[]=carsData;
  @Input() images: string[] = [];
  ngOnInit(): void{}

  

}