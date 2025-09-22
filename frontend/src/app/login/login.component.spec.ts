import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';

import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let fixture: ComponentFixture<LoginComponent>;
  let component: LoginComponent;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([]), FormsModule],
      declarations: [LoginComponent],
      schemas: [NO_ERRORS_SCHEMA] 
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);

    // limpiar localStorage antes de cada test
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('debería crear el componente Login correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debería enviar POST a /api/login y navegar a /bienvenida en caso exitoso', () => {
    // prepara datos
    component.username = 'usuarioPrueba';
    component.password = 'clave123';

    const navSpy = spyOn(router, 'navigate');
    const storageSpy = spyOn(localStorage, 'setItem').and.callFake(() => {});

    component.login();

    // intercepta la petición
    const req = httpMock.expectOne('http://localhost:3000/api/login');
    expect(req.request.method).toBe('POST');
    const mockResp = { usuario: { id: 'u1', username: 'usuarioPrueba' } };
    req.flush(mockResp);

    expect(storageSpy).toHaveBeenCalledWith('usuario', JSON.stringify(mockResp.usuario));
    expect(navSpy).toHaveBeenCalledWith(['/bienvenida']);
  });

  it('debería asignar errorMensaje cuando la respuesta HTTP es error', () => {
    component.username = 'Laura';
    component.password = '12345';

    component.login();

    const req = httpMock.expectOne('http://localhost:3000/api/login');
    expect(req.request.method).toBe('POST');

    req.flush({ error: 'Credenciales invalidas' }, { status: 401, statusText: 'Unauthorized' });

    expect(component.errorMensaje).toBe('Credenciales invalidas');
  });
});
