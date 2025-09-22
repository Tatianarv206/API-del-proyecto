// backend/tests/productoServicio.controller.test.js

const productoCtrl = require('../controllers/productoServicio.controller');
const ProductoServicio = require('../models/productoServicio.model');

jest.mock('../models/productoServicio.model');

describe('Pruebas unitarias - productoServicio.controller', () => {
  let req, res;

  beforeEach(() => {
    req = { params: {}, body: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    jest.clearAllMocks();
  });

  test('crear debe guardar y devolver mensaje', async () => {
    req.body = { nombre: 'Sara' };
    const saveMock = jest.fn().mockResolvedValue({});
    ProductoServicio.mockImplementation(() => ({ save: saveMock }));

    await productoCtrl.crear(req, res);

    expect(saveMock).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ mensaje: 'Guardado correctamente' });
  });

  test('getTodos debe devolver lista', async () => {
    const mock = [{ nombre: 'Carlos' }];
    ProductoServicio.find.mockResolvedValue(mock);

    await productoCtrl.getTodos(req, res);

    expect(ProductoServicio.find).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(mock);
  });

  test('getPorId debe devolver item por id', async () => {
    req.params.id = '55';
    const mock = { _id: '55', nombre: 'Laura' };
    ProductoServicio.findById.mockResolvedValue(mock);

    await productoCtrl.getPorId(req, res);

    expect(ProductoServicio.findById).toHaveBeenCalledWith('55');
    expect(res.json).toHaveBeenCalledWith(mock);
  });

  test('actualizar debe actualizar y devolver item', async () => {
    req.params.id = '77';
    req.body = { nombre: 'Valentina' };
    const updated = { _id: '77', nombre: 'Valentina' };
    ProductoServicio.findByIdAndUpdate.mockResolvedValue(updated);

    await productoCtrl.actualizar(req, res);

    expect(ProductoServicio.findByIdAndUpdate).toHaveBeenCalledWith('77', req.body, { new: true });
    expect(res.json).toHaveBeenCalledWith(updated);
  });

  test('eliminar debe borrar y devolver mensaje', async () => {
    req.params.id = '88';
    ProductoServicio.findByIdAndDelete.mockResolvedValue({});

    await productoCtrl.eliminar(req, res);

    expect(ProductoServicio.findByIdAndDelete).toHaveBeenCalledWith('88');
    expect(res.json).toHaveBeenCalledWith({ mensaje: 'Eliminado correctamente' });
  });
});
