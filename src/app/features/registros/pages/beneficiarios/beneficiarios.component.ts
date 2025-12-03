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
import { BeneficiaryService } from '../../../../core/services/beneficiary.service';
import { Beneficiary } from '../../../../core/models/beneficiary';

@Component({
  selector: 'app-beneficiarios',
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
  templateUrl: './beneficiarios.component.html',
  styleUrls: ['./beneficiarios.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BeneficiariosComponent implements OnInit {
  beneficiaries: Beneficiary[] = [];
  loading = false;
  isModalVisible = false;
  isEditMode = false;
  currentBeneficiary: Beneficiary = this.getEmptyBeneficiary();

  constructor(
    private beneficiaryService: BeneficiaryService,
    private message: NzMessageService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadBeneficiaries();
  }

  loadBeneficiaries(): void {
    this.loading = true;
    this.beneficiaryService.getAll().subscribe({
      next: (data: any) => {
        this.beneficiaries = Array.isArray(data) ? data : (data?.content || []);
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.message.error('Error al cargar beneficiarios');
        this.beneficiaries = [];
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  showModal(): void {
    this.isEditMode = false;
    this.currentBeneficiary = this.getEmptyBeneficiary();
    this.isModalVisible = true;
  }

  showEditModal(beneficiary: Beneficiary): void {
    this.isEditMode = true;
    this.currentBeneficiary = { ...beneficiary };
    this.isModalVisible = true;
  }

  handleOk(): void {
    if (this.isEditMode && this.currentBeneficiary.idBeneficiary) {
      this.beneficiaryService.update(this.currentBeneficiary.idBeneficiary, this.currentBeneficiary).subscribe({
        next: () => {
          this.message.success('Beneficiario actualizado correctamente');
          this.isModalVisible = false;
          this.loadBeneficiaries();
        },
        error: () => {
          this.message.error('Error al actualizar beneficiario');
          this.cdr.markForCheck();
        }
      });
    } else {
      this.beneficiaryService.create(this.currentBeneficiary).subscribe({
        next: () => {
          this.message.success('Beneficiario creado correctamente');
          this.isModalVisible = false;
          this.loadBeneficiaries();
        },
        error: () => {
          this.message.error('Error al crear beneficiario');
          this.cdr.markForCheck();
        }
      });
    }
  }

  handleCancel(): void {
    this.isModalVisible = false;
  }

  deleteBeneficiary(id: number): void {
    this.beneficiaryService.delete(id).subscribe({
      next: () => {
        this.message.success('Beneficiario eliminado correctamente');
        this.loadBeneficiaries();
      },
      error: () => {
        this.message.error('Error al eliminar beneficiario');
        this.cdr.markForCheck();
      }
    });
  }

  trackByBeneficiaryId(index: number, beneficiary: Beneficiary): number {
    return beneficiary.idBeneficiary || index;
  }

  private getEmptyBeneficiary(): Beneficiary {
    return {
      type: 'PERSONA_NATURAL',
      documentNumber: '',
      name: '',
      address: '',
      phone: '',
      email: ''
    };
  }
}
