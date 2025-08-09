//Utilizamos module.export para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
// usamos el sequelize.defina para "definir" el nombre de la entity en la BD, en este caso "cliente"
// Usamos type.Sequelize para definir el tipo de datos de cada atributo de la entidad 
    const Netflix = sequelize.define("netflix", {
        nombre: {
            type: Sequelize.STRING
        },
        sinopsis: {
            type: Sequelize.STRING
        },
        actores: {
            type: Sequelize.STRING
        },
        duracion: {
            type: Sequelize.STRING
        },
        tipo: {
            type: Sequelize.STRING
        },
        categoria: {
            type: Sequelize.STRING
        },
        añolanzamiento: {
            type: Sequelize.INTEGER
        },
        top: {
            type: Sequelize.INTEGER
        }
    });
    return Netflix;
};