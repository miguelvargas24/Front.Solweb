import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { DonationService } from '../../../../core/services/donation.service';
import { DistributionService } from '../../../../core/services/distribution.service';
import { InventoryService } from '../../../../core/services/inventory.service';
import { DonorService } from '../../../../core/services/donor.service';
import { BeneficiaryService } from '../../../../core/services/beneficiary.service';

interface DashboardStats {
  totalDonations: number;
  totalDistributions: number;
  totalInventoryItems: number;
  totalDonors: number;
  totalBeneficiaries: number;
  lowStockItems: number;
}

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    NzCardModule,
    NzStatisticModule,
    NzGridModule,
    NzButtonModule,
    NzIconModule,
    NzSpinModule
  ],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})
export class DashboardPage {
  loading = false;
  stats: DashboardStats = {
    totalDonations: 0,
    totalDistributions: 0,
    totalInventoryItems: 0,
    totalDonors: 0,
    totalBeneficiaries: 0,
    lowStockItems: 0
  };

  constructor(
    private donationService: DonationService,
    private distributionService: DistributionService,
    private inventoryService: InventoryService,
    private donorService: DonorService,
    private beneficiaryService: BeneficiaryService
  ) { }

  // NO carga automáticamente en ngOnInit
  // Solo carga cuando el usuario presiona "Actualizar"

  refreshData(): void {
    this.loading = true;

    // Cargar todas las estadísticas en paralelo
    Promise.all([
      this.loadDonations(),
      this.loadDistributions(),
      this.loadInventory(),
      this.loadDonors(),
      this.loadBeneficiaries()
    ]).then(() => {
      this.loading = false;
    }).catch(() => {
      this.loading = false;
    });
  }

  private loadDonations(): Promise<void> {
    return new Promise((resolve) => {
      this.donationService.getAll().subscribe({
        next: (data: any) => {
          const donations = Array.isArray(data) ? data : (data?.content || []);
          this.stats.totalDonations = donations.length;
          resolve();
        },
        error: () => {
          this.stats.totalDonations = 0;
          resolve();
        }
      });
    });
  }

  private loadDistributions(): Promise<void> {
    return new Promise((resolve) => {
      this.distributionService.getAll().subscribe({
        next: (data: any) => {
          const distributions = Array.isArray(data) ? data : (data?.content || []);
          this.stats.totalDistributions = distributions.length;
          resolve();
        },
        error: () => {
          this.stats.totalDistributions = 0;
          resolve();
        }
      });
    });
  }

  private loadInventory(): Promise<void> {
    return new Promise((resolve) => {
      this.inventoryService.getActive().subscribe({
        next: (data: any) => {
          const inventory = Array.isArray(data) ? data : (data?.content || []);
          this.stats.totalInventoryItems = inventory.length;

          // Calcular items con stock bajo (< 20% de cantidad inicial)
          this.stats.lowStockItems = inventory.filter((item: any) => {
            const percentage = (item.currentQuantity / item.initialQuantity) * 100;
            return percentage < 20;
          }).length;

          resolve();
        },
        error: () => {
          this.stats.totalInventoryItems = 0;
          this.stats.lowStockItems = 0;
          resolve();
        }
      });
    });
  }

  private loadDonors(): Promise<void> {
    return new Promise((resolve) => {
      this.donorService.getAll().subscribe({
        next: (data: any) => {
          const donors = Array.isArray(data) ? data : (data?.content || []);
          this.stats.totalDonors = donors.length;
          resolve();
        },
        error: () => {
          this.stats.totalDonors = 0;
          resolve();
        }
      });
    });
  }

  private loadBeneficiaries(): Promise<void> {
    return new Promise((resolve) => {
      this.beneficiaryService.getAll().subscribe({
        next: (data: any) => {
          const beneficiaries = Array.isArray(data) ? data : (data?.content || []);
          this.stats.totalBeneficiaries = beneficiaries.length;
          resolve();
        },
        error: () => {
          this.stats.totalBeneficiaries = 0;
          resolve();
        }
      });
    });
  }
}
