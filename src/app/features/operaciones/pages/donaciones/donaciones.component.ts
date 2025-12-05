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
import { AuthService } from '../../../../core/services/auth.service';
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
    private authService: AuthService,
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
    this.currentDetail = {
      foodItem: undefined,
      quantity: 0,
      batchNumber: '',
      expirationDate: new Date(),
      observations: ''
    };
    this.isModalVisible = true;
    this.cdr.detectChanges();
  }

  addDetail(): void {
    if (!this.currentDetail.foodItem || !this.currentDetail.quantity || this.currentDetail.quantity <= 0) {
      this.message.warning('Seleccione un alimento y una cantidad válida');
      return;
    }

    if (!this.currentDetail.expirationDate) {
      this.message.warning('Seleccione una fecha de vencimiento');
      return;
    }
    
    // Generar número de lote automáticamente SIEMPRE
    this.currentDetail.batchNumber = this.generateBatchNumber();
    
    // Crear una copia del detalle actual
    const detailToAdd = {
      foodItem: this.currentDetail.foodItem,
      quantity: this.currentDetail.quantity,
      batchNumber: this.currentDetail.batchNumber,
      expirationDate: this.currentDetail.expirationDate,
      observations: this.currentDetail.observations || ''
    };
    
    // Agregar el detalle a la lista
    this.details = [...this.details, detailToAdd];
    
    // Limpiar completamente el formulario para el siguiente detalle
    this.currentDetail = {
      foodItem: undefined,
      quantity: 0,
      batchNumber: '',
      expirationDate: new Date(),
      observations: ''
    };
    
    // Mostrar mensaje de éxito
    this.message.success(`Alimento agregado correctamente (Total: ${this.details.length})`);
    
    // Forzar detección de cambios
    this.cdr.detectChanges();
  }

  removeDetail(index: number): void {
    this.details = this.details.filter((_, i) => i !== index);
    this.message.info(`Detalle eliminado (Total: ${this.details.length})`);
    this.cdr.detectChanges();
  }

  handleOk(): void {
    if (!this.currentDonation.donor || this.details.length === 0) {
      this.message.warning('Complete el formulario y agregue al menos un detalle');
      return;
    }

    console.log('=== Iniciando proceso de guardado de donación ===');
    
    // Refrescar usuario actual desde el servidor
    this.authService.refreshCurrentUser().subscribe({
      next: (refreshedUser) => {
        console.log('✓ Usuario refrescado desde el servidor:', refreshedUser);
        console.log('  - ID Usuario:', refreshedUser.idUser);
        console.log('  - Email:', refreshedUser.email);
        console.log('  - Nombre:', refreshedUser.name);
        
        if (!refreshedUser.idUser) {
          console.error('✗ ERROR: El usuario no tiene idUser');
          this.message.error('Error: Usuario sin ID. Por favor, cierre sesión y vuelva a entrar.');
          return;
        }
        
        this.saveDonation(refreshedUser.idUser);
      },
      error: (err) => {
        console.error('✗ Error al refrescar usuario:', err);
        this.message.error('Error al verificar usuario. Por favor, inicie sesión nuevamente.');
        this.cdr.markForCheck();
      }
    });
  }

  private saveDonation(userId: number): void {
    console.log('Guardando donación con userId:', userId);

    // Preparar donación con formato correcto para el backend
    const donationToSave: any = {
      donor: typeof this.currentDonation.donor === 'number' ? this.currentDonation.donor : this.currentDonation.donor,
      donationDate: this.formatDate(this.currentDonation.donationDate),
      receivedBy: userId,
      observations: this.currentDonation.observations || '',
      status: this.currentDonation.status || 'RECIBIDA',
      details: this.details.map(detail => ({
        foodItem: typeof detail.foodItem === 'number' ? detail.foodItem : detail.foodItem,
        quantity: detail.quantity,
        batchNumber: detail.batchNumber,
        expirationDate: this.formatDate(detail.expirationDate),
        observations: detail.observations || ''
      }))
    };

    console.log('Enviando donación:', donationToSave);

    this.donationService.create(donationToSave).subscribe({
      next: (response) => {
        console.log('Donación creada exitosamente:', response);
        this.message.success('Donación registrada correctamente');
        this.isModalVisible = false;
        this.details = [];
        this.loadDonations();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error completo:', err);
        console.error('Error response:', err.error);
        console.error('Error status:', err.status);
        const errorMsg = err.error?.message || err.error?.error || err.message || 'Error desconocido';
        this.message.error('Error al registrar donación: ' + errorMsg);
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
      status: 'RECIBIDA',
      observations: ''
    };
  }

  private getEmptyDetail(): DonationDetail {
    return {
      foodItem: undefined,
      quantity: 0,
      batchNumber: '',
      expirationDate: new Date(),
      observations: ''
    };
  }

  // Generar número de lote automáticamente: LOTE-YYYYMMDD-XXX
  private generateBatchNumber(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    return `LOTE-${year}${month}${day}-${random}`;
  }

  // Convertir Date a formato yyyy-MM-dd para el backend
  private formatDate(date: Date | string | undefined): string {
    if (!date) {
      const today = new Date();
      return today.toISOString().split('T')[0];
    }
    
    if (typeof date === 'string') {
      // Si ya es string, verificar si está en formato correcto
      if (date.match(/^\d{4}-\d{2}-\d{2}$/)) {
        return date;
      }
      // Si no, intentar parsear
      date = new Date(date);
    }
    
    // Convertir Date a yyyy-MM-dd
    const d = new Date(date);
    if (isNaN(d.getTime())) {
      console.error('Fecha inválida:', date);
      return new Date().toISOString().split('T')[0];
    }
    
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  trackByDonationId(index: number, donation: Donation): number {
    return donation.idDonation || index;
  }

  trackByDetailIndex(index: number): number {
    return index;
  }
}
