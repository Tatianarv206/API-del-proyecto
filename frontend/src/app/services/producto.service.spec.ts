// src/app/services/producto.service.spec.ts

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductoServicioService } from './producto-servicio.service';
import { ProductosServicio } from '../models/producto-servicio';

describe('ProductoServicioService (pruebas unitarias)', () => {
  let service: ProductoServicioService;
  let httpMock: HttpTestingController;
  let baseUrl: string;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductoServicioService]
    });
    service = TestBed.inject(ProductoServicioService);
    httpMock = TestBed.inject(HttpTestingController);
    baseUrl = (service as any).URL_API;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería obtener la lista de items (GET)', () => {
    const mock: ProductosServicio[] = [{ _id: '1', nombre: 'P1', descripcion: '', precio: 10, tipo: 'producto' } as any];

    service.getItems().subscribe(res => {
      expect(res).toEqual(mock);
    });

    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('debería crear un item (POST)', () => {
    const nuevo: ProductosServicio = { nombre: 'N', descripcion: '', precio: 5, tipo: 'producto' } as any;

    service.postItem(nuevo).subscribe(res => {
      expect(res.nombre).toBe('N');
    });

    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('POST');
    req.flush({ _id: '99', ...nuevo });
  });

  it('debería actualizar un item con updateItem (PUT con id)', () => {
    const updated: ProductosServicio = { _id: '7', nombre: 'U', descripcion: '', precio: 20, tipo: 'producto' } as any;

    service.updateItem('7', updated).subscribe(res => {
      expect(res).toEqual(updated);
    });

    const req = httpMock.expectOne(`${baseUrl}/7`);
    expect(req.request.method).toBe('PUT');
    req.flush(updated);
  });

  it('debería eliminar un item (DELETE)', () => {
    service.deleteItem('4').subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne(`${baseUrl}/4`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ success: true });
  });
});
