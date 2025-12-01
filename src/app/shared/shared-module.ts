import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Importar módulos de Ant Design
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzPopoverModule } from 'ng-zorro-antd/popover';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { NzStepsModule } from 'ng-zorro-antd/steps';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';

const NZ_MODULES = [
  NzButtonModule,
  NzIconModule,
  NzInputModule,
  NzFormModule,
  NzTableModule,
  NzModalModule,
  NzCardModule,
  NzLayoutModule,
  NzMenuModule,
  NzSpinModule,
  NzGridModule,
  NzSelectModule,
  NzDatePickerModule,
  NzCheckboxModule,
  NzRadioModule,
  NzSwitchModule,
  NzAlertModule,
  NzDividerModule,
  NzTagModule,
  NzBadgeModule,
  NzAvatarModule,
  NzDropDownModule,
  NzToolTipModule,
  NzPopoverModule,
  NzDrawerModule,
  NzStepsModule,
  NzTabsModule,
  NzPaginationModule,
  NzBreadCrumbModule
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ...NZ_MODULES
  ],
  exports: [
    CommonModule,
    FormsModule,
    ...NZ_MODULES
  ]
})
export class SharedModule { }
