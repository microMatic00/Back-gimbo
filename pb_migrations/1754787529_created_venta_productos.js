/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "hjspm8j9b7ecm89",
    "created": "2025-08-10 00:58:49.190Z",
    "updated": "2025-08-10 00:58:49.190Z",
    "name": "venta_productos",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "0zy0c4uc",
        "name": "socio",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "v8ol15q16rsosmp",
          "cascadeDelete": false,
          "minSelect": null,
          "maxSelect": 1,
          "displayFields": null
        }
      },
      {
        "system": false,
        "id": "xwxiwqhb",
        "name": "fecha",
        "type": "date",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "min": "",
          "max": ""
        }
      },
      {
        "system": false,
        "id": "sjjqqzqf",
        "name": "productos",
        "type": "json",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSize": 2000000
        }
      },
      {
        "system": false,
        "id": "ikdddvoc",
        "name": "total",
        "type": "number",
        "required": true,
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
        "id": "muvhj1cc",
        "name": "metodo_pago",
        "type": "select",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "\"Efectivo\"",
            "\"Tarjeta\"",
            "\"Transferencia\"",
            "\"Otro\""
          ]
        }
      },
      {
        "system": false,
        "id": "tselh8ne",
        "name": "vendedor",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "_pb_users_auth_",
          "cascadeDelete": false,
          "minSelect": null,
          "maxSelect": 1,
          "displayFields": null
        }
      },
      {
        "system": false,
        "id": "1fosejnn",
        "name": "estado",
        "type": "select",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "\"Completada\"",
            "\"Cancelada\""
          ]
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
  const collection = dao.findCollectionByNameOrId("hjspm8j9b7ecm89");

  return dao.deleteCollection(collection);
})
