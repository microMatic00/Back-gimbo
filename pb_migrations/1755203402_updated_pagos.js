/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("uwehawv8hend18l")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "uvo090zu",
    "name": "metodo_pago",
    "type": "select",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "values": [
        "Efectivo",
        "Transferencia bancaria",
        "Tarjeta de Débito",
        "Tarjeta de Crédito"
      ]
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("uwehawv8hend18l")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "uvo090zu",
    "name": "metodo_pago",
    "type": "select",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "values": [
        "Efectivo",
        "Tarjeta",
        "Transferencia",
        "Otro"
      ]
    }
  }))

  return dao.saveCollection(collection)
})
