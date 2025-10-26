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
const app = express();
const port = 8000;


const researchRoutes = require('./routes/researchRoutes');
const researcherRoutes = require('./routes/researcherRoutes');

app.use(express.json());


app.use('/api/research', researchRoutes);
app.use('/api/researchers', researcherRoutes);


app.listen(port, () => {
  console.log(`Szerver fut: http://localhost:${port}`);
});
