import express from 'express';
import mysql from 'mysql2/promise';

const app = express(); //creamos app

app.use(express.json()); // pa mandar jsons

const pool = mysql.createPool({
    host : 'localhost', user : 'root', password : '', database : 'prac2pw3'
}
);
//-------------------------1-----------------------------------
app.post('/categorias', async(req, res) =>{  //post => es para poder insertar
    const {nombre, descripcion} = req.body;  //req.body es sacar y poner los datos de el body de thunder
    const [resultado] = await pool.query('insert into categorias (nombre, descripcion) values (?, ?)', [nombre, descripcion]);
    res.send({mensaje: 'se creo correctamente'});
});

//-------------------------2-----------------------------------


app.get('/categorias', async (req, res) => {       //PARA MOSTAR EN localhost LOS PRODUCTOS (solo puede haber 1 get)
    const [resultado] = await pool.query('select * from categorias'); 
    res.send(resultado);
});

//-------------------------3-----------------------------------
app.get('/categoria/:id', async (req, res) => {   //PARA MOSTRAR LAS CATEGORIAS BUSCANDO CON: hola.com/1          //SI O SI id
    const id = req.params.id;       //creo el x para que funcione el id
    const [resultado]  = await pool.query('select * from categorias where id = ?', [id]);
    const [resultadoq]  = await pool.query('select * from productos where categoria_id = ?', [id]);
    res.json({categoria: resultado[0], productos: resultadoq});
});

//-------------------------4-----------------------------------
app.patch('/categoria/:id', async(req, res) => {
    const {nombre, descripcion} = req.body;
    const id = req.params.id;

    const [resultado] = await pool.query('update categorias set nombre = ?, descripcion = ? where id = ?', [nombre, descripcion, id]);

    res.send({mensaje: 'se actualizo correctamente'});
});

//-------------------------5-----------------------------------
app.delete('/categoria/:id', async(req, res) =>{
    const id = req.params.id;
    const [resultado] = await pool.query('delete from categorias where id = ?', [id]);
    res.send({mensaje: 'se elimino correctamente'})
});




// Iniciar servidor
const PUERTO = 3001;
app.listen(PUERTO, () => {
    console.log(`Servidor en http://localhost:${PUERTO}`);
});