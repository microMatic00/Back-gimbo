/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "yd0h8awy0tcsqdp",
    "created": "2025-08-10 00:44:02.760Z",
    "updated": "2025-08-10 00:44:02.760Z",
    "name": "clases",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "soc5x9ta",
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
        "id": "xp9wxr5f",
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
        "id": "jnmvwtql",
        "name": "instructor",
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
        "id": "vwpmgml3",
        "name": "dia_semana",
        "type": "select",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "\"Lunes\"",
            "\"Martes\"",
            "\"Miércoles\"",
            "\"Jueves\"",
            "\"Viernes\"",
            "\"Sábado\"",
            "\"Domingo\""
          ]
        }
      },
      {
        "system": false,
        "id": "ce9y5qzk",
        "name": "hora_inicio",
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
        "id": "sdzinin3",
        "name": "duracion_minutos",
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
        "id": "3oofyzea",
        "name": "capacidad_maxima",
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
        "id": "n8rtjgo9",
        "name": "activa",
        "type": "bool",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {}
      },
      {
        "system": false,
        "id": "ij0djaxu",
        "name": "nivel",
        "type": "select",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "\"Principiante\"",
            "\"Intermedio\"",
            "\"Avanzado\"",
            "\"Todos\""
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
  const collection = dao.findCollectionByNameOrId("yd0h8awy0tcsqdp");

  return dao.deleteCollection(collection);
})
