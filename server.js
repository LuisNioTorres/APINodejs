const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

app.post('/api/paquetes', (req, res) => {

    const { codigo, destinatario, fechaIngreso } = req.body;

    if (!codigo || codigo.trim() === '') {
        return res.status(400).json({
            mensaje: 'codigo requerido'
        });
    }

    if (!destinatario || destinatario.length > 100) {
        return res.status(400).json({
            mensaje: 'destinatario invalido'
        });
    }

    if (!fechaIngreso || isNaN(Date.parse(fechaIngreso))) {
        return res.status(400).json({
            mensaje: 'fecha invalida'
        });
    }

    const sql =
        `INSERT INTO paquete
        (codigo,destinatario,fecha_ingreso)
        VALUES (?,?,?)`;

    db.query(
        sql,
        [codigo, destinatario, fechaIngreso],
        (err, result) => {

            if (err) {

                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({
                        mensaje: 'codigo ya existe'
                    });
                }

                return res.status(500).json(err);
            }

            res.status(201).json({
                id: result.insertId,
                codigo,
                destinatario,
                fechaIngreso
            });

        }
    );

});

app.get('/api/paquetes', (req, res) => {

    db.query(
        'SELECT * FROM paquete',
        (err, rows) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.status(200).json(rows);

        }
    );

});

app.listen(3000, () => {
    console.log('Servidor ejecutándose en puerto 3000');
});