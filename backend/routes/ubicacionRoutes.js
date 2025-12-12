const express = require('express');
const router = express.Router();
const ubicacionController = require('../controllers/ubicacionController');

router.post('/', ubicacionController.crearUbicacion);
router.get('/', ubicacionController.listarUbicaciones);
router.get('/:id', ubicacionController.obtenerUbicacion);
router.put('/:id', ubicacionController.actualizarUbicacion);
router.delete('/:id', ubicacionController.eliminarUbicacion);

module.exports = router;
