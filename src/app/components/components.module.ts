import { NgModule, LOCALE_ID, DEFAULT_CURRENCY_CODE } from '@angular/core';
import { CommonModule, DATE_PIPE_DEFAULT_OPTIONS, registerLocaleData } from '@angular/common';
import { FormsModule } from '@angular/forms';

import localePt from '@angular/common/locales/pt';

import { AngularMaterialModule } from '../angular-material/angular-material.module';
import { PipesModule } from '../pipes/pipes.module';

import { FilterComponent } from './filter/filter.component';
import { UserDetailComponent } from './user-detail/user-detail.component';
import { UserListComponent } from './user-list/user-list.component';
import { DirectivesModule } from '../directives/directives.module';
import { CardComponent } from './card/card.component';
import { MeuCompComponent } from './meu-comp/meu-comp.component';
import { ObsComObjetoComponent } from './obs-com-objeto/obs-com-objeto.component';
import { ObsComArrayComponent } from './obs-com-array/obs-com-array.component';

registerLocaleData(localePt, 'pt-BR');

@NgModule({
  declarations: [
    FilterComponent,
    UserDetailComponent,
    UserListComponent,
    CardComponent,
    MeuCompComponent,
    ObsComObjetoComponent,
    ObsComArrayComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    AngularMaterialModule,
    PipesModule,
    DirectivesModule,
  ],
  exports: [
    AngularMaterialModule,
    FilterComponent,
    UserDetailComponent,
    UserListComponent,
    CardComponent,
    MeuCompComponent,
    ObsComObjetoComponent,
    ObsComArrayComponent
  ],
  providers: [
    {
      provide: DEFAULT_CURRENCY_CODE,
      useValue: 'BRL'
    },
    {
      provide: LOCALE_ID, 
      useValue: 'pt-BR'
    },
    {
      provide: DATE_PIPE_DEFAULT_OPTIONS, 
      useValue: {
        dateFormat: 'dd/MM/yyyy',
        timezone: '+0000'
      }
    },
  ],
})
export class ComponentsModule { }