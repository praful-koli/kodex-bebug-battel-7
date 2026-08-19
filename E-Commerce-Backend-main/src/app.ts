import express, { Application, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import routes from "./routes";
import { errorHandler, notFound } from "./middlewares/error.middleware";
import { apiReference } from "@scalar/express-api-reference";
import swaggerSpec from "../generated/openapi.json";
import { env } from "process";
const app: Application = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5000",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (_req: Request, res: Response) => {
  res.json({ success: true, message: "E-commerce backend is running" });
});
app.use(
  "/docs",
  apiReference({
    showDeveloperTools: "never",
    spec: {
      content: swaggerSpec,
    },
  }),
);
app.use("/api", routes);
app.listen(process.env.PORT || 5000, () => {
  console.log(`server running on http://localhost:${process.env.PORT || 5000}`);
});
app.use(notFound);
app.use(errorHandler);

export default app;
