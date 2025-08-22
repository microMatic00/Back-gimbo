/// <reference path="../pb_data/types.d.ts" />

migrate(
  (db) => {
    // Update the app settings to allow all origins for CORS
    const dao = new Dao(db);
    const settings = dao.findSettings();

    // Update CORS settings to accept requests from anywhere
    settings.meta.appSettings = {
      ...settings.meta.appSettings,
      cors: {
        allowOrigins: ["*"],
        allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowHeaders: [
          "Authorization",
          "Content-Type",
          "Origin",
          "Accept",
          "X-Requested-With",
        ],
        allowCredentials: true,
        maxAge: 86400, // 1 day
      },
    };

    return dao.saveSettings(settings);
  },
  (db) => {
    // Revert the changes
    const dao = new Dao(db);
    const settings = dao.findSettings();

    // Reset CORS settings
    settings.meta.appSettings = {
      ...settings.meta.appSettings,
      cors: {
        allowOrigins: [],
        allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowHeaders: [],
        allowCredentials: false,
        maxAge: 86400,
      },
    };

    return dao.saveSettings(settings);
  }
);
