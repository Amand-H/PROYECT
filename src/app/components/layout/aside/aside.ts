import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PanelMenuModule } from 'primeng/panelmenu';
import { MenuModule } from 'primeng/menu';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [MenuModule, PanelMenuModule],
  templateUrl: './aside.html',
  styleUrls: ['./aside.css']
})
export class Aside implements OnInit {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Categoria',
        icon: 'pi pi-tags',
        expanded: false,
        items: [
          { label: 'Listar Categorías', icon: 'pi pi-list', expanded: true },
          { label: 'Crear Categoría', icon: 'pi pi-plus', expanded: true }
        ]
      },
      {
        label: 'Plato',
        icon: 'pi pi-cutlery',
        expanded: false,
        items: [
          { label: 'Listar Platos', icon: 'pi pi-list', expanded: true },
          { label: 'Crear Plato', icon: 'pi pi-plus', expanded: true }
        ]
      },
      {
        label: 'Ingrediente',
        icon: 'pi pi-leaf',
        expanded: false,
        items: [
          { label: 'Listar Ingredientes', icon: 'pi pi-list', expanded: true },
          { label: 'Agregar Ingrediente', icon: 'pi pi-plus', expanded: true }
        ]
      },
      {
        label: 'PlatoIngrediente',
        icon: 'pi pi-exchange',
        expanded: false,
        items: [
          { label: 'Asociar Ingrediente a Plato', icon: 'pi pi-link', expanded: true }
        ]
      },
      {
        label: 'Mesa',
        icon: 'pi pi-home',
        expanded: false,
        items: [
          { label: 'Listar Mesas', icon: 'pi pi-list', expanded: true },
          { label: 'Agregar Mesa', icon: 'pi pi-plus', expanded: true }
        ]
      },
      {
        label: 'Pedido',
        icon: 'pi pi-shopping-cart',
        expanded: false,
        items: [
          { label: 'Pedidos Activos', icon: 'pi pi-list', expanded: true },
          { label: 'Crear Nuevo Pedido', icon: 'pi pi-plus', expanded: true }
        ]
      },
      {
        label: 'DetallePedido',
        icon: 'pi pi-list',
        expanded: false,
        items: [
          { label: 'Agregar Plato a Pedido', icon: 'pi pi-plus', expanded: true }
        ]
      },
      {
        label: 'Domicilio',
        icon: 'pi pi-map-marker',
        expanded: false,
        items: [
          { label: 'Pedidos a Domicilio', icon: 'pi pi-list', expanded: true },
          { label: 'Asignar Repartidor', icon: 'pi pi-users', expanded: true }
        ]
      },
      {
        label: 'Repartidor',
        icon: 'pi pi-users',
        expanded: false,
        items: [
          { label: 'Listar Repartidores', icon: 'pi pi-list', expanded: true },
          { label: 'Agregar Repartidor', icon: 'pi pi-plus', expanded: true }
        ]
      },
      {
        label: 'Promocion',
        icon: 'pi pi-star',
        expanded: false,
        items: [
          { label: 'Listar Promociones', icon: 'pi pi-list', expanded: true },
          { label: 'Crear Promoción', icon: 'pi pi-plus', expanded: true }
        ]
      },
      {
        label: 'Pago',
        icon: 'pi pi-money-bill',
        expanded: false,
        items: [
          { label: 'Registrar Pago', icon: 'pi pi-plus', expanded: true },
          { label: 'Historial de Pagos', icon: 'pi pi-list', expanded: true }
        ]
      }
    ];
  }
}
