// EmpleadosComponent - pruebas 
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, NgForm } from '@angular/forms';
import { of } from 'rxjs';

import { EmpleadosComponent } from './empleados.component';
import { EmpleadoService } from '../../service/empleado.service';
import { Empleado } from '../../models/empleado';

declare const M: any;
(window as any).M = { toast: jasmine.createSpy('toast') };

describe('EmpleadosComponent', () => {
  let component: EmpleadosComponent;
  let fixture: ComponentFixture<EmpleadosComponent>;
  let empleadoServiceSpy: jasmine.SpyObj<EmpleadoService>;

     beforeEach(async () => {
    const spy = jasmine.createSpyObj('EmpleadoService', [
      'getEmpleados',
      'postEmpleado',
      'putEmpleado',
      'deleteEmpleado'
    ]);

    spy.getEmpleados.and.returnValue(of([]));

    // añadir la propiedad selectedEmpleado que el componente maneja
    (spy as any).selectedEmpleado = new Empleado();

    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [EmpleadosComponent],
      providers: [{ provide: EmpleadoService, useValue: spy }]
    }).compileComponents();

    fixture = TestBed.createComponent(EmpleadosComponent);
    component = fixture.componentInstance;
    empleadoServiceSpy = TestBed.inject(EmpleadoService) as jasmine.SpyObj<EmpleadoService>;

    fixture.detectChanges();
  });


  it('debería crearse el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería llamar a obtenerEmpleados en ngOnInit', () => {
    empleadoServiceSpy.getEmpleados.and.returnValue(of([]));
    component.ngOnInit();
    expect(empleadoServiceSpy.getEmpleados).toHaveBeenCalled();
  });

  it('debería agregar un nuevo empleado si no tiene _id', () => {
    const mockForm = { value: { name: 'Juan' }, reset: jasmine.createSpy('reset') } as unknown as NgForm;
    empleadoServiceSpy.postEmpleado.and.returnValue(of({} as Empleado));
    empleadoServiceSpy.getEmpleados.and.returnValue(of([]));
    component.agregarEmpleado(mockForm);
    expect(empleadoServiceSpy.postEmpleado).toHaveBeenCalled();
    expect(M.toast).toHaveBeenCalledWith({ html: 'Guardado satisfactoriamente' });
  });

  it('debería actualizar un empleado si tiene _id', () => {
    const mockForm = { value: { _id: '123', name: 'Pedro' }, reset: jasmine.createSpy('reset') } as unknown as NgForm;
    empleadoServiceSpy.putEmpleado.and.returnValue(of({} as Empleado));
    empleadoServiceSpy.getEmpleados.and.returnValue(of([]));
    component.agregarEmpleado(mockForm);
    expect(empleadoServiceSpy.putEmpleado).toHaveBeenCalled();
    expect(M.toast).toHaveBeenCalledWith({ html: 'Actualizado satisfactoriamente' });
  });

  it('debería resetear el formulario y el empleado seleccionado', () => {
    const mockForm = { reset: jasmine.createSpy('reset') } as unknown as NgForm;
    component.resetForm(mockForm);
    expect(mockForm.reset).toHaveBeenCalled();
    expect(component.empleadoService.selectedEmpleado).toEqual(new Empleado());
  });

  it('debería eliminar un empleado', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    empleadoServiceSpy.deleteEmpleado.and.returnValue(of({}));
    empleadoServiceSpy.getEmpleados.and.returnValue(of([]));
    component.eliminarEmpleado('123');
    expect(empleadoServiceSpy.deleteEmpleado).toHaveBeenCalledWith('123');
    expect(M.toast).toHaveBeenCalledWith({ html: 'Empleado eliminado' });
  });
});
