const express = require("express");
const router = express.Router();
const abilityDao = require("../dao/talent.dao"); 

// rutas de habilidades
router.get('/', abilityDao.getAll);
router.get('/:id', abilityDao.getById);
router.post('/', abilityDao.create);

module.exports = router;