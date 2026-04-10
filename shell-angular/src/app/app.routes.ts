import { Routes } from '@angular/router';
import { RemoteWrapperComponent } from './remote-wrapper.component';

export const routes: Routes = [
  {
    path: 'catalog',
    component: RemoteWrapperComponent,
    data: {
      remoteName: 'catalogReact',
      exposedModule: './mount',
      props: { basePath: '/catalog' }
    }
  }
];