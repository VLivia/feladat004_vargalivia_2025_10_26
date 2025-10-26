/*
* File: rese
* Author: Varga Lívia 
* Copyright: 2025, Varga Lívia
* Group: Szoft II/2/E
* Date: 2025-10-26
* Github: Varga Lívia
* Licenc: MIT
*/

exports.index = (req, res) => {
  res.json({ crud: "read", name: "Varga Lívia", success: true });
};

exports.store = (req, res) => {
  res.json({ crud: "create", name: "Varga Lívia", success: true });
};

exports.update = (req, res) => {
  res.json({ crud: "update", name: "Varga Lívia", success: true });
};

exports.destroy = (req, res) => {
  res.json({ crud: "delete", name: "Varga Lívia", success: true });
};