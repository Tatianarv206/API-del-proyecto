//src/app/register/register.component.spec.ts

import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RegisterComponent } from './register.component';

describe('RegisterComponent (sin backend real)', () => {
  let fixture: ComponentFixture<RegisterComponent>;
  let component: RegisterComponent;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [RegisterComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crear componente', () => {
    expect(component).toBeTruthy();
  });

  it('registrar() debe hacer POST y navegar a /login (simulado)', fakeAsync(() => {
    component.username = 'u';
    component.correo = 'u@test.com';
    component.password = '1234';

    const navSpy = spyOn(router, 'navigate');

    component.registrar();

    const req = httpMock.expectOne('http://localhost:3000/api/register');
    expect(req.request.method).toBe('POST');
    req.flush({ status: 'ok' });

   
    tick(2000);
    expect(navSpy).toHaveBeenCalledWith(['/login']);
  }));

  it('registrar() debe asignar mensaje de error cuando el backend responde error', () => {
    component.username = 'u';
    component.correo = 'u@test.com';
    component.password = '1234';

    component.registrar();

    const req = httpMock.expectOne('http://localhost:3000/api/register');
    req.flush({ error: 'Usuario ya existe' }, { status: 400, statusText: 'Bad Request' });

    expect(component.mensaje).toBe('Usuario ya existe');
  });
});
