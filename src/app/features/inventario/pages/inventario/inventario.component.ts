import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzMessageService } from 'ng-zorro-antd/message';
import { InventoryService } from '../../../../core/services/inventory.service';
import { FoodItemService } from '../../../../core/services/food-item.service';
import { Inventory } from '../../../../core/models/inventory';
import { FoodItem } from '../../../../core/models/food-item';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzTableModule,
    NzButtonModule,
    NzInputModule,
    NzSelectModule,
    NzIconModule,
    NzTagModule
  ],
  templateUrl: './inventario.component.html',
  styleUrls: ['./inventario.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InventarioComponent implements OnInit {
  inventory: Inventory[] = [];
  filteredInventory: Inventory[] = [];
  foodItems: FoodItem[] = [];
  loading = false;
  selectedFoodItem: number | null = null;
  searchText = '';

  constructor(
    private inventoryService: InventoryService,
    private foodItemService: FoodItemService,
    private message: NzMessageService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadInventory();
    this.loadFoodItems();
  }

  loadInventory(): void {
    this.loading = true;
    this.inventoryService.getActive().subscribe({
      next: (data: any) => {
        // Manejar respuesta paginada
        const inventoryData = Array.isArray(data) ? data : (data?.content || []);
        this.inventory = inventoryData;
        this.filteredInventory = inventoryData;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.message.error('Error al cargar inventario');
        this.inventory = [];
        this.filteredInventory = [];
        this.loading = false;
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

  applyFilters(): void {
    this.filteredInventory = this.inventory.filter(item => {
      const matchesFoodItem = !this.selectedFoodItem || item.foodItem?.idFoodItem === this.selectedFoodItem;
      const matchesSearch = !this.searchText ||
        item.batchNumber?.toLowerCase().includes(this.searchText.toLowerCase()) ||
        item.foodItem?.name?.toLowerCase().includes(this.searchText.toLowerCase()) ||
        item.location?.toLowerCase().includes(this.searchText.toLowerCase());

      return matchesFoodItem && matchesSearch;
    });
    this.cdr.markForCheck();
  }

  clearFilters(): void {
    this.selectedFoodItem = null;
    this.searchText = '';
    this.filteredInventory = this.inventory;
    this.cdr.markForCheck();
  }

  getFoodName(item: Inventory): string {
    return item.foodItem?.name || '-';
  }

  getDonorName(item: Inventory): string {
    if (typeof item.donor === 'object' && item.donor?.businessName) {
      return item.donor.businessName;
    }
    return '-';
  }

  getStockStatus(item: Inventory): { color: string; text: string } {
    const percentage = (item.currentQuantity / item.initialQuantity) * 100;

    if (percentage > 50) {
      return { color: 'green', text: 'Disponible' };
    } else if (percentage > 20) {
      return { color: 'orange', text: 'Stock Bajo' };
    } else {
      return { color: 'red', text: 'Stock Crítico' };
    }
  }

  getExpirationStatus(expirationDate: Date | string): { color: string; text: string } {
    const now = new Date();
    const expiration = new Date(expirationDate);
    const daysUntilExpiration = Math.floor((expiration.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (daysUntilExpiration < 0) {
      return { color: 'red', text: 'Vencido' };
    } else if (daysUntilExpiration <= 30) {
      return { color: 'orange', text: `${daysUntilExpiration} días` };
    } else {
      return { color: 'green', text: `${daysUntilExpiration} días` };
    }
  }

  trackByInventoryId(index: number, item: Inventory): number {
    return item.idInventory || index;
  }
}
