import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMessageService } from 'ng-zorro-antd/message';
import { DonorService } from '../../../../core/services/donor.service';
import { Donor } from '../../../../core/models/donor';

@Component({
  selector: 'app-donantes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzTableModule,
    NzButtonModule,
    NzModalModule,
    NzFormModule,
    NzInputModule,
    NzIconModule
  ],
  templateUrl: './donantes.component.html',
  styleUrls: ['./donantes.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DonantesComponent implements OnInit {
  donors: Donor[] = [];
  loading = false;
  isModalVisible = false;
  isEditMode = false;
  currentDonor: Donor = this.getEmptyDonor();

  constructor(
    private donorService: DonorService,
    private message: NzMessageService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadDonors();
  }

  loadDonors(): void {
    this.loading = true;
    this.donorService.getAll().subscribe({
      next: (data: any) => {
        this.donors = Array.isArray(data) ? data : (data?.content || []);
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.message.error('Error al cargar donantes');
        this.donors = [];
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  showModal(): void {
    this.isEditMode = false;
    this.currentDonor = this.getEmptyDonor();
    this.isModalVisible = true;
  }

  showEditModal(donor: Donor): void {
    this.isEditMode = true;
    this.currentDonor = { ...donor };
    this.isModalVisible = true;
  }

  handleOk(): void {
    if (this.isEditMode && this.currentDonor.idDonor) {
      this.donorService.update(this.currentDonor.idDonor, this.currentDonor).subscribe({
        next: () => {
          this.message.success('Donante actualizado correctamente');
          this.isModalVisible = false;
          this.loadDonors();
        },
        error: () => {
          this.message.error('Error al actualizar donante');
          this.cdr.markForCheck();
        }
      });
    } else {
      this.donorService.create(this.currentDonor).subscribe({
        next: () => {
          this.message.success('Donante creado correctamente');
          this.isModalVisible = false;
          this.loadDonors();
        },
        error: () => {
          this.message.error('Error al crear donante');
          this.cdr.markForCheck();
        }
      });
    }
  }

  handleCancel(): void {
    this.isModalVisible = false;
  }

  deleteDonor(id: number): void {
    this.donorService.delete(id).subscribe({
      next: () => {
        this.message.success('Donante eliminado correctamente');
        this.loadDonors();
      },
      error: () => {
        this.message.error('Error al eliminar donante');
        this.cdr.markForCheck();
      }
    });
  }

  trackByDonorId(index: number, donor: Donor): number {
    return donor.idDonor || index;
  }

  private getEmptyDonor(): Donor {
    return {
      ruc: '',
      businessName: '',
      address: '',
      contactName: '',
      contactPhone: '',
      contactEmail: ''
    };
  }
}
