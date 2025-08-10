// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Netflix = db.netflix;
const Op = db.Sequelize.Op;

// Create and Save a new netflix
exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el nombre, de lo contrario returna error
    if (!req.body.nombre || !req.body.sinopsis || !req.body.actores || !req.body.duracion || !req.body.tipo || !req.body.categoria || !req.body.añolanzamiento || !req.body.top) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a pelicula, definiendo una variable con la estructura del reques para luego solo ser enviada como parametro mas adelante. 
    const pelicula = {
        nombre: req.body.nombre,
        sinopsis: req.body.sinopsis,
        actores: req.body.actores,
        duracion: req.body.duracion,
        tipo: req.body.tipo,
        categoria: req.body.categoria,
        añolanzamiento: req.body.añolanzamiento,
        top: req.body.top
    };

    // Save a new tipo (Pelicula/Serie) into the database
    Netflix.create(pelicula)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the pelicula."
            });
        });
};

// Retrieve all pelicula from the database.
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    pelicula.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving peliculas."
            });
        });
};

// Find a single pelicula with an id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Netflix.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving tipo with id=" + id
            });
        });
};

// Update a pelicula by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Netflix.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Pelicula was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update pelicula with id=${id}. Maybe pelicula was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating tipo with id=" + id
            });
        });
};

// Delete a pelicula with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos 
    Netflix.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Pelicula was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete pelicula with id=${id}. El pelicula no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete pelicula with id=" + id
            });
        });
};

// Delete all peliculas from the database.
exports.deleteAll = (req, res) => {
    Netflix.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} peliculas were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all peliculas."
            });
        });
};
