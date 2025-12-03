import { Component, OnInit } from '@angular/core';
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
import { DistributionService } from '../../../../core/services/distribution.service';
import { BeneficiaryService } from '../../../../core/services/beneficiary.service';
import { FoodItemService } from '../../../../core/services/food-item.service';
import { InventoryService } from '../../../../core/services/inventory.service';
import { Distribution, DistributionDetail } from '../../../../core/models/distribution';
import { Beneficiary } from '../../../../core/models/beneficiary';
import { FoodItem } from '../../../../core/models/food-item';
import { Inventory } from '../../../../core/models/inventory';

@Component({
  selector: 'app-distribuciones',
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
  templateUrl: './distribuciones.component.html',
  styleUrls: ['./distribuciones.component.css']
})
export class DistribucionesComponent implements OnInit {
  distributions: Distribution[] = [];
  beneficiaries: Beneficiary[] = [];
  foodItems: FoodItem[] = [];
  inventory: Inventory[] = [];
  loading = false;
  isModalVisible = false;
  currentDistribution: Distribution = this.getEmptyDistribution();
  details: DistributionDetail[] = [];
  currentDetail: DistributionDetail = this.getEmptyDetail();
  availableBatches: Inventory[] = [];

  constructor(
    private distributionService: DistributionService,
    private beneficiaryService: BeneficiaryService,
    private foodItemService: FoodItemService,
    private inventoryService: InventoryService,
    private message: NzMessageService
  ) { }

  ngOnInit(): void {
    this.loadDistributions();
    this.loadBeneficiaries();
    this.loadFoodItems();
    this.loadInventory();
  }

  loadDistributions(): void {
    this.loading = true;
    this.distributionService.getAll().subscribe({
      next: (data: any) => {
        this.distributions = Array.isArray(data) ? data : (data?.content || []);
        this.loading = false;
      },
      error: () => {
        this.message.error('Error al cargar distribuciones');
        this.distributions = [];
        this.loading = false;
      }
    });
  }

  loadBeneficiaries(): void {
    this.beneficiaryService.getAll().subscribe({
      next: (data: any) => {
        this.beneficiaries = Array.isArray(data) ? data : (data?.content || []);
      },
      error: () => this.message.error('Error al cargar beneficiarios')
    });
  }

  loadFoodItems(): void {
    this.foodItemService.getAll().subscribe({
      next: (data: any) => {
        this.foodItems = Array.isArray(data) ? data : (data?.content || []);
      },
      error: () => this.message.error('Error al cargar alimentos')
    });
  }

  loadInventory(): void {
    this.inventoryService.getActive().subscribe({
      next: (data: any) => {
        this.inventory = Array.isArray(data) ? data : (data?.content || []);
      },
      error: () => this.message.error('Error al cargar inventario')
    });
  }

  onFoodItemChange(): void {
    if (this.currentDetail.foodItem) {
      this.availableBatches = this.inventory.filter(
        inv => inv.foodItem?.idFoodItem === this.currentDetail.foodItem && inv.active
      );
    } else {
      this.availableBatches = [];
    }
    this.currentDetail.batchNumber = '';
  }

  showModal(): void {
    this.currentDistribution = this.getEmptyDistribution();
    this.details = [];
    this.isModalVisible = true;
  }

  addDetail(): void {
    if (!this.currentDetail.foodItem || !this.currentDetail.quantity || !this.currentDetail.batchNumber) {
      this.message.warning('Complete todos los campos del detalle');
      return;
    }

    const inventoryItem = this.inventory.find(
      inv => inv.foodItem?.idFoodItem === this.currentDetail.foodItem && inv.batchNumber === this.currentDetail.batchNumber
    );

    if (!inventoryItem || inventoryItem.currentQuantity < this.currentDetail.quantity) {
      this.message.error('Stock insuficiente para el lote seleccionado');
      return;
    }

    this.details.push({ ...this.currentDetail });
    this.currentDetail = this.getEmptyDetail();
    this.availableBatches = [];
  }

  removeDetail(index: number): void {
    this.details.splice(index, 1);
  }

  handleOk(): void {
    if (!this.currentDistribution.beneficiary || this.details.length === 0) {
      this.message.warning('Complete el formulario y agregue al menos un detalle');
      return;
    }

    const distributionToSave = {
      ...this.currentDistribution,
      details: this.details
    };

    this.distributionService.create(distributionToSave).subscribe({
      next: () => {
        this.message.success('Distribución registrada correctamente');
        this.isModalVisible = false;
        this.loadDistributions();
        this.loadInventory();
      },
      error: () => this.message.error('Error al registrar distribución')
    });
  }

  handleCancel(): void {
    this.isModalVisible = false;
  }

  deleteDistribution(id: number): void {
    this.distributionService.delete(id).subscribe({
      next: () => {
        this.message.success('Distribución eliminada correctamente');
        this.loadDistributions();
      },
      error: () => this.message.error('Error al eliminar distribución')
    });
  }

  getBeneficiaryName(distribution: Distribution): string {
    if (distribution.beneficiary && typeof distribution.beneficiary === 'object') {
      return (distribution.beneficiary as any).name || '-';
    }
    return '-';
  }

  getStatusColor(status: string): string {
    const colors: any = {
      'PENDIENTE': 'orange',
      'ENTREGADA': 'green',
      'CANCELADA': 'red'
    };
    return colors[status] || 'default';
  }

  getAvailableQuantity(batchNumber: string): number {
    const item = this.inventory.find(inv => inv.batchNumber === batchNumber);
    return item ? item.currentQuantity : 0;
  }

  getFoodItemName(foodItemId: number | FoodItem | undefined): string {
    if (!foodItemId) return '-';
    if (typeof foodItemId === 'object') return foodItemId.name || '-';
    const food = this.foodItems.find(f => f.idFoodItem === foodItemId);
    return food?.name || '-';
  }

  private getEmptyDistribution(): Distribution {
    return {
      distributionDate: new Date(),
      deliveredBy: 1,
      status: 'PENDIENTE',
      observations: ''
    };
  }

  private getEmptyDetail(): DistributionDetail {
    return {
      quantity: 0,
      batchNumber: ''
    };
  }
}
