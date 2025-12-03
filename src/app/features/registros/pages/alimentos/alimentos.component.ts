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
import { NzMessageService } from 'ng-zorro-antd/message';
import { FoodItemService } from '../../../../core/services/food-item.service';
import { FoodItem } from '../../../../core/models/food-item';

@Component({
  selector: 'app-alimentos',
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
    NzTagModule
  ],
  templateUrl: './alimentos.component.html',
  styleUrls: ['./alimentos.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AlimentosComponent implements OnInit {
  foodItems: FoodItem[] = [];
  loading = false;
  isModalVisible = false;
  isEditMode = false;
  currentFoodItem: FoodItem = this.getEmptyFoodItem();

  categories = ['GRANOS', 'ENLATADOS', 'LACTEOS', 'ACEITES', 'CARNES', 'VERDURAS', 'FRUTAS', 'BEBIDAS', 'OTROS'];
  units = ['KG', 'LT', 'UN'];

  constructor(
    private foodItemService: FoodItemService,
    private message: NzMessageService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadFoodItems();
  }

  loadFoodItems(): void {
    this.loading = true;
    this.foodItemService.getAll().subscribe({
      next: (data: any) => {
        this.foodItems = Array.isArray(data) ? data : (data?.content || []);
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.message.error('Error al cargar alimentos');
        this.foodItems = [];
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  showModal(): void {
    this.isEditMode = false;
    this.currentFoodItem = this.getEmptyFoodItem();
    this.isModalVisible = true;
  }

  showEditModal(foodItem: FoodItem): void {
    this.isEditMode = true;
    this.currentFoodItem = { ...foodItem };
    this.isModalVisible = true;
  }

  handleOk(): void {
    if (this.isEditMode && this.currentFoodItem.idFoodItem) {
      this.foodItemService.update(this.currentFoodItem.idFoodItem, this.currentFoodItem).subscribe({
        next: () => {
          this.message.success('Alimento actualizado correctamente');
          this.isModalVisible = false;
          this.loadFoodItems();
        },
        error: () => {
          this.message.error('Error al actualizar alimento');
          this.cdr.markForCheck();
        }
      });
    } else {
      this.foodItemService.create(this.currentFoodItem).subscribe({
        next: () => {
          this.message.success('Alimento creado correctamente');
          this.isModalVisible = false;
          this.loadFoodItems();
        },
        error: () => {
          this.message.error('Error al crear alimento');
          this.cdr.markForCheck();
        }
      });
    }
  }

  handleCancel(): void {
    this.isModalVisible = false;
  }

  deleteFoodItem(id: number): void {
    this.foodItemService.delete(id).subscribe({
      next: () => {
        this.message.success('Alimento eliminado correctamente');
        this.loadFoodItems();
      },
      error: () => {
        this.message.error('Error al eliminar alimento');
        this.cdr.markForCheck();
      }
    });
  }

  trackByFoodItemId(index: number, item: FoodItem): number {
    return item.idFoodItem || index;
  }

  private getEmptyFoodItem(): FoodItem {
    return {
      name: '',
      description: '',
      unitOfMeasure: 'KG',
      category: 'GRANOS'
    };
  }
}
