/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "9laadb428mqnykk",
    "created": "2025-08-10 00:51:58.232Z",
    "updated": "2025-08-10 00:51:58.232Z",
    "name": "inventario",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "6qmncj7o",
        "name": "nombre",
        "type": "text",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "min": null,
          "max": null,
          "pattern": ""
        }
      },
      {
        "system": false,
        "id": "s83ti4qw",
        "name": "descripcion",
        "type": "editor",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "convertUrls": false
        }
      },
      {
        "system": false,
        "id": "uetxyk82",
        "name": "categiria",
        "type": "select",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "\"Máquina\"",
            "\"Peso libre\"",
            "\"Cardio\"",
            "\"Accesorio\"",
            "\"Complemento\"",
            "\"Otro\""
          ]
        }
      },
      {
        "system": false,
        "id": "1kujp8ib",
        "name": "cantidad",
        "type": "number",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": null,
          "max": null,
          "noDecimal": false
        }
      },
      {
        "system": false,
        "id": "oj5v0sxe",
        "name": "precio_unitario",
        "type": "number",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": null,
          "max": null,
          "noDecimal": false
        }
      },
      {
        "system": false,
        "id": "bvr7rmgm",
        "name": "fecha_compra",
        "type": "date",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": "",
          "max": ""
        }
      },
      {
        "system": false,
        "id": "cgvltrpk",
        "name": "proveedor",
        "type": "text",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": null,
          "max": null,
          "pattern": ""
        }
      },
      {
        "system": false,
        "id": "yrghcahe",
        "name": "estado",
        "type": "select",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "Nuevo\"",
            "\"Bueno\"",
            "\"Regular\"",
            "\"Necesita reparación\"",
            "\"Fuera de servicio"
          ]
        }
      },
      {
        "system": false,
        "id": "yevgyl65",
        "name": "cod_inventario",
        "type": "text",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": null,
          "max": null,
          "pattern": ""
        }
      },
      {
        "system": false,
        "id": "i5uoz2lc",
        "name": "notas_mantenimiento",
        "type": "editor",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "convertUrls": false
        }
      },
      {
        "system": false,
        "id": "4bnen1jm",
        "name": "ultima_revision",
        "type": "date",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": "",
          "max": ""
        }
      },
      {
        "system": false,
        "id": "y0gieuyk",
        "name": "proxima_revision",
        "type": "date",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": "",
          "max": ""
        }
      }
    ],
    "indexes": [],
    "listRule": null,
    "viewRule": null,
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "options": {}
  });

  return Dao(db).saveCollection(collection);
}, (db) => {
  const dao = new Dao(db);
  const collection = dao.findCollectionByNameOrId("9laadb428mqnykk");

  return dao.deleteCollection(collection);
})
