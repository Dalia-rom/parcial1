module.exports = app => {
    const netflix = require("../controllers/netflix.controller.js");
    var router = require("express").Router();
    // Create a new tipo
    router.post("/create/", netflix.create);
    // Retrieve all tipos
    router.get("/", netflix.findAll);
    // Retrieve a single tipo with id
    router.get("/:id", netflix.findOne);
    // Update a tipo with id
    router.put("/update/:id", netflix.update);
    // Delete a tipo with id
    router.delete("/delete/:id", netflix.delete);
    // Delete all tipos
    router.delete("/delete/", netflix.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/netflix/
    app.use("/api/netflix", router);
};
