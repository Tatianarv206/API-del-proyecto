// src/app/productos-servicios/productos-servicios.component.spec.ts

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';

import { ProductosServiciosComponent } from './productos-servicios.component';
import { ProductoServicioService } from '../services/producto-servicio.service';
import { ProductosServicio } from '../models/producto-servicio';

describe('ProductosServiciosComponent (pruebas unitarias)', () => {
  let component: ProductosServiciosComponent;
  let fixture: ComponentFixture<ProductosServiciosComponent>;
  let serviceSpy: jasmine.SpyObj<ProductoServicioService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('ProductoServicioService', [
      'getItems',
      'postItem',
      'updateItem',
      'deleteItem'
    ]);

    await TestBed.configureTestingModule({
      declarations: [ProductosServiciosComponent],
      providers: [{ provide: ProductoServicioService, useValue: spy }],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductosServiciosComponent);
    component = fixture.componentInstance;
    serviceSpy = TestBed.inject(ProductoServicioService) as jasmine.SpyObj<ProductoServicioService>;

    spyOn(console, 'log').and.stub();
    spyOn(console, 'error').and.stub();

    // asegurar que getItems devuelva algo antes de inicializar el componente
    serviceSpy.getItems.and.returnValue(of([]));
    fixture.detectChanges();
  });

  it('crearItem (modo creación) debe llamar a postItem, luego getItems y limpiar formulario', () => {
    component.modoEdicion = false;
    component.nuevoItem = { nombre: 'Nuevo', descripcion: 'desc', precio: 5, tipo: 'producto' } as any;

    serviceSpy.postItem.and.returnValue(of({ _id: '10', ...component.nuevoItem } as any));
    serviceSpy.getItems.and.returnValue(of([]));

    const limpiarSpy = spyOn(component, 'limpiarFormulario');

    component.crearItem();

    expect(serviceSpy.postItem).toHaveBeenCalledWith(component.nuevoItem);
    expect(serviceSpy.getItems).toHaveBeenCalled();
    expect(limpiarSpy).toHaveBeenCalled();
  });

  it('debería asignar los items al inicializarse', () => {
    const mockItems: ProductosServicio[] = [
      { _id: '1', nombre: 'P1', descripcion: 'd', precio: 10, tipo: 'producto' } as any
    ];
    serviceSpy.getItems.and.returnValue(of(mockItems));

    component.ngOnInit();

    expect(serviceSpy.getItems).toHaveBeenCalled();
    expect(component.items).toEqual(mockItems);
  });

  it('debería crearse el componente', () => {
    expect(component).toBeTruthy();
  });

  it('editarItem debe preparar el formulario para edición', () => {
    const item = { _id: '99', nombre: 'X', descripcion: 'd', precio: 9, tipo: 'servicio' } as any;
    component.editarItem(item);
    expect(component.nuevoItem.nombre).toBe('X');
    expect(component.modoEdicion).toBeTrue();
    expect(component.idEnEdicion).toBe('99');
  });

  it('eliminarItem debe llamar a deleteItem y remover el item del arreglo', () => {
    const a: ProductosServicio = { _id: 'a', nombre: 'A', descripcion: '', precio: 1, tipo: 'producto' } as any;
    const b: ProductosServicio = { _id: 'b', nombre: 'B', descripcion: '', precio: 2, tipo: 'producto' } as any;
    component.items = [a, b];

    serviceSpy.deleteItem.and.returnValue(of({}));

    component.eliminarItem('a');

    expect(serviceSpy.deleteItem).toHaveBeenCalledWith('a');
    expect(component.items.find(it => it._id === 'a')).toBeUndefined();
    expect(component.items.length).toBe(1);
  });

  it('crearItem (modo edición) debe llamar y actualizar items', () => {
    const original: ProductosServicio = { _id: '2', nombre: 'Old', descripcion: 'd', precio: 2, tipo: 'producto' } as any;
    component.items = [original];
    component.modoEdicion = true;
    component.idEnEdicion = '2';
    component.nuevoItem = { _id: '2', nombre: 'Updated', descripcion: 'd2', precio: 20, tipo: 'producto' } as any;

    serviceSpy.updateItem.and.returnValue(of(component.nuevoItem));
    const limpiarSpy = spyOn(component, 'limpiarFormulario');

    component.crearItem();

    expect(serviceSpy.updateItem).toHaveBeenCalledWith('2', component.nuevoItem);
    expect(component.items.find(it => it._id === '2')?.nombre).toBe('Updated');
    expect(limpiarSpy).toHaveBeenCalled();
  });

  it('limpiarFormulario debe reiniciar nuevoItem y modoEdicion', () => {
    component.nuevoItem = { nombre: 'T', descripcion: 'd', precio: 3, tipo: 'producto' } as any;
    component.modoEdicion = true;
    component.idEnEdicion = '10';

    component.limpiarFormulario();

    expect(component.nuevoItem.nombre).toBe('');
    expect(component.modoEdicion).toBeFalse();
    expect(component.idEnEdicion).toBe('');
  });
});
