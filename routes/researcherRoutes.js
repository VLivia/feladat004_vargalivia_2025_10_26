/*
* File: rese
* Author: Varga Lívia 
* Copyright: 2025, Varga Lívia
* Group: Szoft II/2/E
* Date: 2025-10-26
* Github: Varga Lívia
* Licenc: MIT
*/

const express = require('express');
const router = express.Router();
const controller = require('../controllers/researcherController');

router.get('/', controller.index);
router.post('/', controller.store);
router.put('/', controller.update);
router.delete('/', controller.destroy);

module.exports = router;