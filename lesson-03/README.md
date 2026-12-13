# Express Request va Response Vazifasi

## 1. Postman misollari

- **req.params** (URL manzil ichidagi o'zgaruvchi):
  `GET http://localhost:3000/api/previews/15` -> Bu yerda `15` qiymati `req.params.id` bo'lib keladi.

- **req.query** (URL oxiridagi so'rov parametrlari):
  `GET http://localhost:3000/api/previews?limit=10&sort=asc` -> `limit` va `sort` qiymatlari `req.query` orqali olinadi.

- **req.body** (So'rov tanasida yuboriladigan JSON ma'lumot):
  `POST http://localhost:3000/api/previews`
  Body (JSON): `{"title": "Yangi darslik"}`

- **req.headers** (Qo'shimcha texnik ma'lumotlar va ruxsatnomalar):
  Headers bo'limida `Content-Type: application/json` yoki `Authorization: Bearer token123` yuborish.

## 2. Savolga javob

**Savol:** Nima uchun `?view=full&view=summary` kabi takroriy query kelganda birinchisini olish o‘rniga 400 bilan rad etish kerak?

**Javob:** Bir xil nomdagi query parametri ikki marta yuborilganda, Express uni oddiy matn emas, balki massiv (`['full', 'summary']`) ko'rinishida qabul qiladi va dastur qaysi birini tanlashni bilmay xato ishlashi mumkin. Shu sababli noaniqlikni oldini olish va foydalanuvchiga so'rov xato tuzilganini aniq bildirish uchun `400 Bad Request` statusi bilan rad etish eng to'g'ri yo'ldir.