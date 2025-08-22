/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "2htzax8p3c59vdg",
    "created": "2025-08-10 00:54:17.238Z",
    "updated": "2025-08-10 00:54:17.238Z",
    "name": "mantenimientos",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "d7qb9qhl",
        "name": "equipo",
        "type": "relation",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "9laadb428mqnykk",
          "cascadeDelete": false,
          "minSelect": null,
          "maxSelect": 1,
          "displayFields": null
        }
      },
      {
        "system": false,
        "id": "pk3qyi83",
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
        "id": "9fo4pi7m",
        "name": "tipo",
        "type": "select",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "\"Preventivo\"",
            "\"Correctivo\"",
            "\"Limpieza\""
          ]
        }
      },
      {
        "system": false,
        "id": "onxr1jip",
        "name": "descripcion",
        "type": "editor",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "convertUrls": false
        }
      },
      {
        "system": false,
        "id": "2zrl7wyh",
        "name": "costo",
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
        "id": "deqzwfjz",
        "name": "responsable",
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
        "id": "h7rnyoas",
        "name": "estado",
        "type": "select",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "\"Pendiente\"",
            "\"En proceso\"",
            "\"Completado\"",
            "\"Cancelado\""
          ]
        }
      },
      {
        "system": false,
        "id": "l3j9xtl6",
        "name": "notas",
        "type": "editor",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "convertUrls": false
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
  const collection = dao.findCollectionByNameOrId("2htzax8p3c59vdg");

  return dao.deleteCollection(collection);
})
