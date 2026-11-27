const express = require('express')
const fs = require('fs')
const pc = require('picocolors')

const juegos = require('./BBDD/juegos.json')
const compras = require('./BBDD/compras.json')

const app = express()
const port = 4567

app.use(express.json())

// Middleware
app.use((req, res, next) => {
    res.on('finish', () => {
        const texto = `${req.method} ${req.url} ${res.statusCode}`
        console.log(res.statusCode < 400 ? pc.green(texto) : pc.red(texto))
    })
    next()
})

// ENDPOINTS compras
app.get('/api/compras', (req, res) => {
    res.status(200).json(compras)
})

app.get('/api/compras/:titulo', (req, res) => {
    const tit = req.params.titulo
    const juego = juegos.find(j => j.titulo === tit)
    if (!juego) {
        return res.status(404).json({error: 'Juego no encontrado'})
    }
    res.status(200).json(compras.filter(c => c.juegoId === juego.id))
})

app.post('/api/compras', (req, res) => {
    const juegoId = req.body.juegoId
    const juego = juegos.find(j => j.id === juegoId)

    if (!juego){
        return res.status(404).json({error: 'Juego no encontrado'
    });
    if (juego.retirado) {
        return res.status(409).json({error: 'Juego retirado'})
    }
    }

    const numero = compras.length + 1
    const NuevoCodigo = {
        codigo: `C ${String(numero).padStart(3, '0')}`,
        juegoId: req.body.juegoId,
        usuario: req.body.usuario,
        fecha: req.body.fecha,
        estado: 'Activa'
    }
    compras.push(NuevoCodigo)
    fs.writeFileSync('./BBDD/compras.json', JSON.stringify(compras, null, 2))
    fs.writeFileSync('./BBDD/juegos.json', JSON.stringify(juegos, null, 2))
    res.status(201).json(NuevoCodigo)
})


app.put('/api/compras/:id', (req, res)=>{
    const ide = Number(req.params.id)
})

app.delete('/api/compras/:id', (req, res)=>{
    const ide = Number(req.params.id)

})
// ENDPOINTS juegos
app.get('/api/juegos', (req, res) => {
    res.status(200).json(juegos)
})

app.get('/api/juegos/:id', (req, res) => {
    const ide = Number(req.params.id)
    const juego = juegos.find(j => j.id === ide)
    if (!juego){
        return res.status(404).json({error: 'Juego no encontrado'})
    }
    res.status(200).json(juego)
})

app.post('/api/juegos', (req, res) => {
    const juegazo = {
        id: ide,
        titulo: req.body.titulo,
        desarrollador: req.body.desarrollador,
        anio: req.body.anio,
        genero: req.body.genero,
        precio: req.body.precio
    }
    juegos.push(juegazo)
    fs.writeFileSync('./BBDD/juegos.json', JSON.stringify(juegos, null, 2))
    res.status(201).json(juegazo)
})

app.put('/api/juegos/:id', (req, res) => {
    const ide = Number(req.params.id)
    const juego = juegos.find(j => j.id === ide)
    if (!juego) {
        return res.status(404).json({error: 'Juego no encontrado'})
    }

    fs.writeFileSync('./BBDD/juegos.json', JSON.stringify(juegos, null, 2))
    res.status(200).json(juego)
})

app.put('/api/juegos/:id', (req, res) =>{
    const ide = Number(req.params.id)
    const Actu = {
        id :  req.ide,
        titulo: req.body.titulo,
        desarrollador: req.body.desarrollador,
        anio: req.body.anio,
        genero: req.body.genero,
        precio: req.body.precio
    }
})

app.use((req, res) => {
    res.status(404).json({error: 'Pagina no encontrada'})
})

app.listen(port, () => {
    console.log(`Escuchando en el puerto ${port}`)
})

