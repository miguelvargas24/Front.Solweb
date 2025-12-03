import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzMessageService } from 'ng-zorro-antd/message';
import { DonationService } from '../../../../core/services/donation.service';
import { DonorService } from '../../../../core/services/donor.service';
import { FoodItemService } from '../../../../core/services/food-item.service';
import { Donation, DonationDetail } from '../../../../core/models/donation';
import { Donor } from '../../../../core/models/donor';
import { FoodItem } from '../../../../core/models/food-item';

@Component({
  selector: 'app-donaciones',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzTableModule,
    NzButtonModule,
    NzModalModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzIconModule,
    NzTagModule,
    NzDatePickerModule
  ],
  templateUrl: './donaciones.component.html',
  styleUrls: ['./donaciones.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DonacionesComponent implements OnInit {
  donations: Donation[] = [];
  donors: Donor[] = [];
  foodItems: FoodItem[] = [];
  loading = false;
  isModalVisible = false;
  currentDonation: Donation = this.getEmptyDonation();
  details: DonationDetail[] = [];
  currentDetail: DonationDetail = this.getEmptyDetail();

  constructor(
    private donationService: DonationService,
    private donorService: DonorService,
    private foodItemService: FoodItemService,
    private message: NzMessageService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadDonations();
    this.loadDonors();
    this.loadFoodItems();
  }

  loadDonations(): void {
    this.loading = true;
    this.donationService.getAll().subscribe({
      next: (data: any) => {
        // Manejar respuesta paginada del backend
        if (data && data.content && Array.isArray(data.content)) {
          this.donations = data.content;
        } else if (Array.isArray(data)) {
          this.donations = data;
        } else {
          this.donations = [];
        }
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.message.error('Error al cargar donaciones');
        this.donations = [];
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadDonors(): void {
    this.donorService.getAll().subscribe({
      next: (data: any) => {
        this.donors = Array.isArray(data) ? data : (data?.content || []);
        this.cdr.markForCheck();
      },
      error: () => {
        this.message.error('Error al cargar donantes');
        this.cdr.markForCheck();
      }
    });
  }

  loadFoodItems(): void {
    this.foodItemService.getAll().subscribe({
      next: (data: any) => {
        this.foodItems = Array.isArray(data) ? data : (data?.content || []);
        this.cdr.markForCheck();
      },
      error: () => {
        this.message.error('Error al cargar alimentos');
        this.cdr.markForCheck();
      }
    });
  }

  showModal(): void {
    this.currentDonation = this.getEmptyDonation();
    this.details = [];
    this.isModalVisible = true;
  }

  addDetail(): void {
    if (!this.currentDetail.foodItem || !this.currentDetail.quantity) {
      this.message.warning('Complete los campos del detalle');
      return;
    }
    this.details.push({ ...this.currentDetail });
    this.currentDetail = this.getEmptyDetail();
    this.cdr.markForCheck();
  }

  removeDetail(index: number): void {
    this.details.splice(index, 1);
    this.cdr.markForCheck();
  }

  handleOk(): void {
    if (!this.currentDonation.donor || this.details.length === 0) {
      this.message.warning('Complete el formulario y agregue al menos un detalle');
      return;
    }

    const donationToSave = {
      ...this.currentDonation,
      details: this.details
    };

    this.donationService.create(donationToSave).subscribe({
      next: () => {
        this.message.success('Donación registrada correctamente');
        this.isModalVisible = false;
        this.loadDonations();
      },
      error: () => {
        this.message.error('Error al registrar donación');
        this.cdr.markForCheck();
      }
    });
  }

  handleCancel(): void {
    this.isModalVisible = false;
    this.cdr.markForCheck();
  }

  deleteDonation(id: number): void {
    this.donationService.delete(id).subscribe({
      next: () => {
        this.message.success('Donación eliminada correctamente');
        this.loadDonations();
      },
      error: () => {
        this.message.error('Error al eliminar donación');
        this.cdr.markForCheck();
      }
    });
  }

  getDonorName(donation: Donation): string {
    if (donation.donor && typeof donation.donor === 'object') {
      return (donation.donor as any).businessName || '-';
    }
    return '-';
  }

  getStatusColor(status: string): string {
    const colors: any = {
      'PENDIENTE': 'orange',
      'RECIBIDA': 'green',
      'CANCELADA': 'red'
    };
    return colors[status] || 'default';
  }

  getFoodItemName(foodItemId: number | FoodItem | undefined): string {
    if (!foodItemId) return '-';
    if (typeof foodItemId === 'object') return foodItemId.name || '-';
    const food = this.foodItems.find(f => f.idFoodItem === foodItemId);
    return food?.name || '-';
  }

  private getEmptyDonation(): Donation {
    return {
      donationDate: new Date(),
      receivedBy: 1,
      status: 'PENDIENTE',
      observations: ''
    };
  }

  private getEmptyDetail(): DonationDetail {
    return {
      quantity: 0,
      batchNumber: '',
      expirationDate: new Date()
    };
  }

  trackByDonationId(index: number, donation: Donation): number {
    return donation.idDonation || index;
  }

  trackByDetailIndex(index: number): number {
    return index;
  }
}
