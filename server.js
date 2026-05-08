import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import { getDb } from "./db.js";
import { createRegisterRouter } from "./routes/register.js";
import { createLoginRouter } from "./routes/login.js";
import { createScheduleRouter } from "./routes/schedule.js";
import { createPublicBookingRouter } from "./routes/publicBooking.js";
import { createCustomerAuthRouter } from "./routes/customerAuth.js";
import { requireBarberAuth, requireCustomerAuth } from "./middleware/auth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.use(cors());
app.use(express.json({ limit: "32kb" }));

const db = getDb();
const { register } = createRegisterRouter(db);
const { login } = createLoginRouter(db);
const scheduleApi = createScheduleRouter(db);
const publicBookingApi = createPublicBookingRouter(db);
const customerAuthApi = createCustomerAuthRouter(db);

const scheduleRouter = express.Router();
scheduleRouter.use(requireBarberAuth);
scheduleRouter.get("/slots", (req, res, next) => {
  try {
    scheduleApi.getSlots(req, res);
  } catch (e) {
    next(e);
  }
});
scheduleRouter.post("/slots", (req, res, next) => {
  try {
    scheduleApi.postSlot(req, res);
  } catch (e) {
    next(e);
  }
});
scheduleRouter.delete("/slots/:id", (req, res, next) => {
  try {
    scheduleApi.deleteSlot(req, res);
  } catch (e) {
    next(e);
  }
});

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/berber/kayit", (req, res, next) => {
  register(req, res).catch(next);
});

app.post("/api/berber/giris", (req, res, next) => {
  login(req, res).catch(next);
});

app.get("/api/berber/me", requireBarberAuth, (req, res) => {
  const row = db
    .prepare(
      "SELECT id, nickname, shop_name FROM barbers WHERE id = ?"
    )
    .get(req.barberId);
  if (!row) {
    return res.status(401).json({ error: "kullanıcı bulunamadı" });
  }
  res.json({
    id: row.id,
    nickname: row.nickname,
    shopName: row.shop_name,
  });
});

app.use("/api/berber/schedule", scheduleRouter);

app.post("/api/musteri/kayit", (req, res, next) => {
  customerAuthApi.register(req, res).catch(next);
});

app.post("/api/musteri/giris", (req, res, next) => {
  customerAuthApi.login(req, res).catch(next);
});

app.get("/api/musteri/me", requireCustomerAuth, (req, res) => {
  const row = db
    .prepare("SELECT id, nickname FROM customers WHERE id = ?")
    .get(req.customerId);
  if (!row) {
    return res.status(401).json({ error: "kullanıcı bulunamadı" });
  }
  res.json({
    id: row.id,
    nickname: row.nickname,
  });
});

app.get(
  "/api/public/barbers/:nickname/slots",
  (req, res, next) => {
    try {
      publicBookingApi.getPublicSlots(req, res);
    } catch (e) {
      next(e);
    }
  }
);

app.post("/api/public/bookings", (req, res, next) => {
  try {
    publicBookingApi.postBooking(req, res);
  } catch (e) {
    next(e);
  }
});

app.get("/", (_req, res) => {
  res.redirect("/index.html");
});
app.use(express.static(path.join(__dirname, "..", "public")));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "sunucu hatası" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Berber randevu http://0.0.0.0:${PORT}`);
});
