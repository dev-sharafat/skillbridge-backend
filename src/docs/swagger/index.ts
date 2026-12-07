import { Application, Request, Response } from "express";
import { swaggerBaseConfig } from "./config";
import { adminSwagger } from "./modules/admin.swagger";
import { authSwagger } from "./modules/auth.swagger";
import { availabilitySwagger } from "./modules/availability.swagger";
import { bookingSwagger } from "./modules/booking.swagger";
import { categorySwagger } from "./modules/category.swagger";
import { reviewSwagger } from "./modules/review.swagger";
import { showcaseSwagger } from "./modules/showcase.swagger";
import { studentSwagger } from "./modules/student.swagger";
import { tutorSwagger } from "./modules/tutor.swagger";

export const swaggerSpec = {
  ...swaggerBaseConfig,
  paths: {
    ...authSwagger,
    ...categorySwagger,
    ...tutorSwagger,
    ...availabilitySwagger,
    ...bookingSwagger,
    ...studentSwagger,
    ...reviewSwagger,
    ...adminSwagger,
    ...showcaseSwagger,
  },
};

const swaggerUiHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SkillBridge API — Swagger UI</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  <style>
    body { margin: 0; background: #fafafa; }
  </style>
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-standalone-preset.js"></script>
  <script>
    window.onload = function () {
      window.ui = SwaggerUIBundle({
        url: "/api-docs/swagger.json",
        dom_id: "#swagger-ui",
        deepLinking: true,
        persistAuthorization: true,
        withCredentials: true,
        presets: [
          SwaggerUIBundle.presets.apis,
          SwaggerUIStandalonePreset,
        ],
        layout: "StandaloneLayout",
      });
    };
  </script>
</body>
</html>`;

export const setupSwagger = (app: Application): void => {
  app.get("/api-docs/swagger.json", (_req: Request, res: Response) => {
    res.setHeader("Content-Type", "application/json");
    res.status(200).json(swaggerSpec);
  });

  app.get(["/api-docs", "/api-docs/"], (_req: Request, res: Response) => {
    res.setHeader("Content-Type", "text/html");
    res.status(200).send(swaggerUiHtml);
  });
};
