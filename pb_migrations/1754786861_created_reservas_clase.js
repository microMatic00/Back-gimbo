/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "c648hnlju5ufznh",
    "created": "2025-08-10 00:47:41.917Z",
    "updated": "2025-08-10 00:47:41.917Z",
    "name": "reservas_clase",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "sdoesz9g",
        "name": "clase",
        "type": "relation",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "yd0h8awy0tcsqdp",
          "cascadeDelete": false,
          "minSelect": null,
          "maxSelect": 1,
          "displayFields": null
        }
      },
      {
        "system": false,
        "id": "hkob4r3g",
        "name": "socio",
        "type": "relation",
        "required": true,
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
        "id": "7uzka5o9",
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
        "id": "0ce8p6pz",
        "name": "estado",
        "type": "select",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "\"Confirmada\"",
            "\"Cancelada\"",
            "\"Asistió\"",
            "\"Faltó\""
          ]
        }
      },
      {
        "system": false,
        "id": "hkjcdd12",
        "name": "creado_en",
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
  const collection = dao.findCollectionByNameOrId("c648hnlju5ufznh");

  return dao.deleteCollection(collection);
})
