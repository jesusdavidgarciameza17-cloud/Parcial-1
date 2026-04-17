const express = require('express');
const router = express.Router();
const jobDao = require('../dao/job.dao');

const { dbTalento, dbEmpleos } = require('../services/mysql.service');


router.get('/', jobDao.getAll);
router.get('/:id', jobDao.getById);
router.post('/', jobDao.create);



router.post('/postular', async (req, res) => {
  const { id_candidate, id_offer } = req.body;

  try {
   
    const [candidate] = await dbTalento.query(
      "SELECT * FROM candidate WHERE id_candidate = ? AND state = 'activo'",
      [id_candidate]
    );

    if (candidate.length === 0) {
      return res.status(400).json({ error: "Candidato no existe o inactivo " });
    }

   
    const [skills] = await dbTalento.query(`
      SELECT ca.*
      FROM candidate_ability ca
      JOIN DB_empleos.offer_ability oa
      ON ca.id_ability = oa.id_ability
      WHERE ca.id_candidate = ?
      AND oa.id_offer = ?
      AND ca.level >= oa.level_min
    `, [id_candidate, id_offer]);

    if (skills.length === 0) {
      return res.status(400).json({ error: "No cumple habilidades " });
    }

    
    const [exists] = await dbEmpleos.query(
      "SELECT * FROM postulation WHERE id_candidate = ? AND id_offer = ?",
      [id_candidate, id_offer]
    );

    if (exists.length > 0) {
      return res.status(400).json({ error: "Ya se postuló " });
    }

    
    const [result] = await dbEmpleos.query(
      "INSERT INTO postulation (id_candidate, id_offer, state, date_postulation) VALUES (?, ?, 'en proceso', NOW())",
      [id_candidate, id_offer]
    );

    res.json({
      message: "Postulación exitosa ",
      id: result.insertId
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;