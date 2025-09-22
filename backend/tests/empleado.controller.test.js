// backend/tests/empleado.controller.test.js

const empleadoCtrl = require('../controllers/empleado.controller');
const Empleado = require('../models/empleado');

jest.mock('../models/empleado');

describe('Pruebas unitarias - empleado.controller', () => {
  let req, res;

  beforeEach(() => {
    req = { body: {}, params: {} };
    res = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
    jest.clearAllMocks();
  });

  test('getEmpleados debe devolver todos los empleados', async () => {
    const empleadosMock = [{ name: 'Carlos' }, { name: 'Ana' }];
    Empleado.find.mockResolvedValue(empleadosMock);

    await empleadoCtrl.getEmpleados(req, res);

    expect(Empleado.find).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(empleadosMock);
  });

  test('createEmpleados debe crear un empleado y devolver status', async () => {
    req.body = { name: 'Pedro', position: 'Analista', office: 'Bogotá', salary: 5000 };
    const saveMock = jest.fn().mockResolvedValue({});
    Empleado.mockImplementation(() => ({ save: saveMock }));

    await empleadoCtrl.createEmpleados(req, res);

    expect(saveMock).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ status: 'Empleado guardado' });
  });

  test('getUnicoEmpleado debe devolver un empleado por ID', async () => {
    req.params.id = '123';
    const empleadoMock = { _id: '123', name: 'Laura' };
    Empleado.findById.mockResolvedValue(empleadoMock);

    await empleadoCtrl.getUnicoEmpleado(req, res);

    expect(Empleado.findById).toHaveBeenCalledWith('123');
    expect(res.json).toHaveBeenCalledWith(empleadoMock);
  });

  test('editarEmpleado debe actualizar y devolver status', async () => {
    req.params.id = '5';
    req.body = { name: 'Sara', position: 'Desarrolladora', office: 'Cali', salary: 2500 };
    Empleado.findByIdAndUpdate.mockResolvedValue({});

    await empleadoCtrl.editarEmpleado(req, res);

    expect(Empleado.findByIdAndUpdate).toHaveBeenCalledWith('5', { $set: {
      name: 'Sara', position: 'Desarrolladora', office: 'Cali', salary: 2500
    } }, { new: true });
    expect(res.json).toHaveBeenCalledWith({ status: 'Empleado Actualizado' });
  });

  test('eliminarEmpleado debe borrar y devolver status', async () => {
    req.params.id = '9';
    Empleado.findByIdAndDelete.mockResolvedValue({});

    await empleadoCtrl.eliminarEmpleado(req, res);

    expect(Empleado.findByIdAndDelete).toHaveBeenCalledWith('9');
    expect(res.json).toHaveBeenCalledWith({ status: 'Empleado Eliminado' });
  });
});
