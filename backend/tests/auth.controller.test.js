// backend/tests/auth.controller.test.js

const authCtrl = require('../controllers/auth.controller');
const Usuario = require('../models/usuario');
const bcrypt = require('bcrypt');

jest.mock('../models/usuario');

describe('Pruebas unitarias - auth.controller', () => {
  let req, res;

  beforeEach(() => {
    req = { body: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    jest.clearAllMocks();
  });

  test('register devuelve 400 si el usuario ya existe', async () => {
    req.body = { username: 'user1', correo: 'u@gmail.com', password: 'pass' };
    Usuario.findOne.mockResolvedValue({ username: 'user1' });

    await authCtrl.register(req, res);

    expect(Usuario.findOne).toHaveBeenCalledWith({ username: 'user1' });
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'El usuario ya existe' });
  });

  test('register registra usuario y responde status', async () => {
    req.body = { username: 'newuser', correo: 'x@y.com', password: '1234' };
    Usuario.findOne.mockResolvedValue(null);
    jest.spyOn(bcrypt, 'hash').mockResolvedValue('hashedpw');
    const saveMock = jest.fn().mockResolvedValue({});
    Usuario.mockImplementation(() => ({ save: saveMock }));

    await authCtrl.register(req, res);

    expect(Usuario.findOne).toHaveBeenCalledWith({ username: 'newuser' });
    expect(bcrypt.hash).toHaveBeenCalledWith('1234', 9);
    expect(saveMock).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ status: 'Usuario registrado exitosamente' });
  });

  test('register maneja error y responde 400', async () => {
    req.body = { username: 'u', correo: 'c', password: 'p' };
    Usuario.findOne.mockRejectedValue(new Error('fail'));

    await authCtrl.register(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ error: 'Error al registrar usuario' }));
  });

  test('login responde 404 si usuario no existe', async () => {
    req.body = { username: 'noone', password: 'p' };
    Usuario.findOne.mockResolvedValue(null);

    await authCtrl.login(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Usuario o contraseña incorrectos. Intenta nuevamente.' });
  });

  test('login responde 401 si contraseña invalida', async () => {
    req.body = { username: 'user', password: 'bad' };
    Usuario.findOne.mockResolvedValue({ username: 'user', password: 'hash' });
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(false);

    await authCtrl.login(req, res);

    expect(bcrypt.compare).toHaveBeenCalledWith('bad', 'hash');
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'Usuario o contraseña incorrectos. Intenta nuevamente.' });
  });

  test('login responde usuario cuando login correcto', async () => {
    const usuarioMock = { username: 'user', password: 'hash', id: 'u1' };
    req.body = { username: 'user', password: 'good' };
    Usuario.findOne.mockResolvedValue(usuarioMock);
    jest.spyOn(bcrypt, 'compare').mockResolvedValue(true);

    await authCtrl.login(req, res);

    expect(res.json).toHaveBeenCalledWith({ status: 'Login exitoso', usuario: usuarioMock });
  });

  test('login maneja error y responde 500', async () => {
    req.body = { username: 'Laura', password: '123' };
    Usuario.findOne.mockRejectedValue(new Error('boom'));

    await authCtrl.login(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ error: 'Error al iniciar sesión' }));
  });
});
