import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EmpleadoService } from './empleado.service';
import { Empleado } from '../models/empleado';

describe('EmpleadoService', () => {
  let service: EmpleadoService;
  let httpMock: HttpTestingController;
  let baseUrl: string;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EmpleadoService]
    });
    service = TestBed.inject(EmpleadoService);
    httpMock = TestBed.inject(HttpTestingController);
    baseUrl = (service as any).URL_API;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería obtener la lista de empleados', () => {
    const mockEmpleados: Empleado[] = [
      { _id: '1', name: 'Ana', office: 'Dev', position: 'HQ', salary: 1000 } as any
    ];

    service.getEmpleados().subscribe(empleados => {
      expect(empleados.length).toBe(1);
      expect(empleados).toEqual(mockEmpleados);
    });

    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockEmpleados);
  });

  it('debería crear un empleado', () => {
    const newEmpleado: Empleado = { _id: '2', name: 'Luis', office: 'QA', position: 'Remote', salary: 800 } as any;

    service.postEmpleado(newEmpleado).subscribe(res => {
      expect(res).toEqual(newEmpleado);
    });

    const req = httpMock.expectOne(baseUrl);
    expect(req.request.method).toBe('POST');
    req.flush(newEmpleado);
  });

  it('debería actualizar un empleado', () => {
    const updatedEmpleado: Empleado = { _id: '3', name: 'Marta', office: 'PM', position: 'HQ', salary: 1500 } as any;

    service.putEmpleado(updatedEmpleado).subscribe(res => {
      expect(res).toEqual(updatedEmpleado);
    });

    const req = httpMock.expectOne(`${baseUrl}/3`);
    expect(req.request.method).toBe('PUT');
    req.flush(updatedEmpleado);
  });

  it('debería eliminar un empleado', () => {
    service.deleteEmpleado('4').subscribe(res => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne(`${baseUrl}/4`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ success: true });
  });
});

