import { AfterViewInit, Component, OnInit, ViewChild, ViewEncapsulation, Renderer2, RendererFactory2 } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { TemplateRef } from '@angular/core';

import { TableService } from './modele.service';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ChangeDetectorRef } from '@angular/core';

import { ConfigService } from './config.service';

import { ModalService } from './modal.service';

import { ModeleDetailComponent } from './modele-detail/modele-detail.component';

import { RendererService } from './renderer.service';
//import "~bootstrap/scss/bootstrap";
import { BehaviorSubject } from 'rxjs';


export interface CarData {
  vehicleMake: string;
  vehicleModel: string;
  vehicleModelVersion: string;
  vehicleMakeLogo: string;
  drivetrainPowerHP: number;
  performanceAcceleration?: number;
  performanceTopspeed: number;
  rangeWLTP: number;
  rangeReal: number;
  efficiencyReal: number;
  chargePlug: string;
  chargeStandardPower: number;
  chargeStandardPhase: number;
  chargeStandardPhaseAmp: number;
  fastChargePlug: string;
  fastChargePowerMax?: number;
  batteryCapacityFull: number;
  image: string;
  id: string;
  canRead: boolean;
  makerImage: string;
  images: string[];
  isDeleted: boolean;
  isFavorite: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [ConfigService],
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent implements OnInit, AfterViewInit {
  title = 'my-angular-app';
  displayedColumn: string[] = ['vehicleMake', 'vehicleModel', 'vehicleModelVersion', 'rangeReal', 'actions'];
  isDarkMode = false;
 dataSource = new MatTableDataSource<CarData>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  @ViewChild('modalTemplate') modalTemplate!: TemplateRef<any>;
  @ViewChild('vehicleModal') vehicleModal!: TemplateRef<any>;
  @ViewChild('favoritesModal') favoritesModal!: TemplateRef<any>;
  @ViewChild('deletedModal') deletedModal!: TemplateRef<any>;

  selectedCar: CarData | null = null;
  isModalOpen = false;
  modalRef?: BsModalRef;
  selectedVehicle?: CarData;

  modalData: { selectedVehicle: CarData | null } = { selectedVehicle: null };

  deletedItems: CarData[] = [];
  favoriteCars: CarData[] = [];

  constructor(
    private http: HttpClient,
    private modalService: BsModalService,
    public configService: ConfigService,
    public dialog: MatDialog,
    private service: TableService,
    private cdr: ChangeDetectorRef,
    private renderer: Renderer2
  ) { 
    this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.applyTheme();
  }
  toggleTheme() {  
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
  }

  private applyTheme() { 
    if (this.isDarkMode) {
      this.renderer.addClass(document.body, 'dark-theme');
    } else {
      this.renderer.removeClass(document.body, 'dark-theme');
    }
  }
  private rawData: CarData[] = [];  // Variable temporaire pour stocker les données brutes
  
ngOnInit() {
    this.http.get<CarData[]>('/assets/cars.json').subscribe((data: CarData[]) => {
      this.rawData = data.map(car => ({  // Map pour initialiser isDeleted/isFavorite proprement
        ...car,
        isDeleted: car.isDeleted ?? false,
        isFavorite: car.isFavorite ?? false
      }));
      this.updateDataSource();  // Appel à une nouvelle méthode pour updater quand prêt
    }, (error: any) => {
      console.error('Error fetching data:', error);
    });
  }

  ngAfterViewInit() {
    this.updateDataSource();  // Assigner paginator/sort ici, une fois la vue prête
  }

  private updateDataSource() {
    if (this.rawData.length > 0 && this.paginator && this.sort) {
      this.dataSource.data = this.rawData;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.paginator.pageSize = 10;
      this.cdr.detectChanges();
    }
  }

  trackByIndex(index: number, item: any): number {
    return index;
  }

  trackByDetail(index: number, detail: { label: string, value: any }): string {
    return detail.label;
  }

  trackByCar(index: number, car: CarData): string {
    return car.id;
  }

  transformCarData(item: CarData): any {
    return {
      vehicleMake: item.vehicleMake,
      vehicleMakeLogo: item.vehicleMakeLogo,
      vehicleModel: item.vehicleModel,
      vehicleModelVersion: item.vehicleModelVersion,
      performanceAcceleration: item.performanceAcceleration,
      performanceTopspeed: item.performanceTopspeed,
      rangeReal: item.rangeReal,
      efficiencyReal: item.efficiencyReal,
      chargePlug: item.chargePlug,
      chargeStandardPower: item.chargeStandardPower,
      chargeStandardPhase: item.chargeStandardPhase,
      fastChargePlug: item.fastChargePlug,
      fastChargePowerMax: item.fastChargePowerMax,
      batteryCapacityFull: item.batteryCapacityFull,
      rangeWLTP: item.rangeWLTP,
      id: item.id,
      canRead: item.canRead,
      images: item.images,

    };

  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage()
    }
  }

  getImageURLs(makerImage: string | undefined): string[] {
    const baseUrl = this.configService.getBaseUrl();
    if (makerImage) {
      return [`${baseUrl}${makerImage}`];
    }
    return [];
  }

  getImageCarouselURLs(images: string[] | undefined): string[] {
    const baseUrl = this.configService.getBaseUrl();
    if (images&& images.length > 0) {
      // Construct the full image URLs using the base URL and the relative image paths
      return images.map(image => `${baseUrl}${image}`);
    }
    return [];
  }
  getSingleImageCarouselURLs(image: string): string[] {
    const baseUrl = this.configService.getBaseUrl();
    return image ? [`${baseUrl}${image}`] : [];
  }


  openCarModal(row: CarData): void {
    this.selectedVehicle = row;
    this.dialog.open(this.vehicleModal, {
      width: '90%',
      maxWidth: '900px',
      height: '90vh',
      panelClass: 'car-modal-container'
    });
  }

  showCarDetails(car: any) {
    this.selectedCar = car; // Store selected car's details
  }

  openFavoritesModal(): void {
    this.dialog.open(this.favoritesModal, {
      width: '500px',
      maxWidth: '90vw'
    });
  }


  getFavoriteCars(): CarData[] {
    return this.dataSource.data.filter(car => car.isFavorite);
  }

  deleteOrRestoreRow(row: CarData): void {
    row.isDeleted = !row.isDeleted;
    if (row.isDeleted) {
      const index = this.dataSource.data.indexOf(row);
      if (index !== -1) {
        this.dataSource.data.splice(index, 1);
        this.deletedItems.push(row);
      }
    } else {
      const index = this.deletedItems.indexOf(row);
      if (index !== -1) {
        this.deletedItems.splice(index, 1);
        this.dataSource.data.push(row);
      }
    }
    this.dataSource._updateChangeSubscription(); // Refresh the data source
  }

  showDeletedItems(): void {
    this.dialog.open(this.deletedModal, { 
      width: '500px',
      maxWidth: '90vw'
    });
  }
  closeModal(): void {
    this.dialog.closeAll();
  }
  restoreCar(car: CarData): void {
    const index = this.deletedItems.findIndex(item => item === car);
    if (index !== -1) {
      this.deletedItems.splice(index, 1); // Remove the car from deletedItems
      this.dataSource.data = [...this.dataSource.data, car]; // Add the car back to dataSource's data array
      this.dataSource.data.push(car);
      this.dataSource._updateChangeSubscription();
    }
  }


  toggleFavorite(car: CarData): void {
    car.isFavorite = !car.isFavorite;

    if (car.isFavorite) {
      this.favoriteCars.push(car);
    } else {
      const index = this.favoriteCars.findIndex(item => item === car);
      if (index !== -1) {
        this.favoriteCars.splice(index, 1);
      }
    }
  }

  onImgError(event: any) {
    event.target.src = '/assets/no-image.png'; // Remplacez par un chemin d'image fallback réel si besoin
  }

  getCarDetails(car: CarData | null): { label: string, value: any }[] {
  if (!car) return []; // Safety pour null
  return [
    { label: 'Accélération 0-100 km/h', value: car.performanceAcceleration ?? 'N/A' },
    { label: 'Vitesse maximale', value: `${car.performanceTopspeed} km/h` },
    { label: 'Autonomie WLTP', value: `${car.rangeWLTP} km` },
    { label: 'Autonomie réelle', value: `${car.rangeReal} km` },
    { label: 'Efficacité réelle', value: `${car.efficiencyReal} Wh/km` },
    { label: 'Puissance moteur', value: `${car.drivetrainPowerHP} HP` },
    { label: 'Prise de charge', value: car.chargePlug },
    { label: 'Puissance charge standard', value: `${car.chargeStandardPower} kW` },
    { label: 'Phase charge standard', value: car.chargeStandardPhase },
    { label: 'Ampérage phase', value: car.chargeStandardPhaseAmp },
    { label: 'Prise charge rapide', value: car.fastChargePlug },
    { label: 'Puissance charge rapide max', value: `${car.fastChargePowerMax ?? 'N/A'} kW` },
    { label: 'Capacité batterie', value: `${car.batteryCapacityFull} kWh` },
    { label: 'ID', value: car.id },
    { label: 'Peut lire', value: car.canRead ? 'Oui' : 'Non' }
  ];
}
  
}
