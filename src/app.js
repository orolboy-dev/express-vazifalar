import express from 'express';

export function createApp() {
  const app = express();

  // 1. JSON formatdagi so'rovlarni o'qish uchun middleware
  app.use(express.json());

  // 2. Yangi preview yaratish endpointi
  app.post('/api/previews', (req, res) => {
    // So'rov tanasidan (body) title ni ajratib olamiz
    const { title } = req.body ?? {};

    // Tekshiruv 1: title matn (string) ekanligini tekshiramiz
    if (typeof title !== 'string') {
      return res.status(422).json({
        xato: "title maydoni matn (string) ko'rinishida bo'lishi shart"
      });
    }

    // Tekshiruv 2: Boshi va oxiridagi bo'sh joylarni olib tashlaymiz
    const tozalanganTitle = title.trim();

    // Tekshiruv 3: Uzunligi 3 dan kam yoki 120 dan ko'p emasligini tekshiramiz
    if (tozalanganTitle.length < 3 || tozalanganTitle.length > 120) {
      return res.status(422).json({
        xato: "title kamida 3 ta va ko'pi bilan 120 ta belgidan iborat bo'lishi kerak"
      });
    }

    // Hammasi to'g'ri bo'lsa, 201 (Created) status bilan javob qaytaramiz
    return res.status(201).json({
      xabar: "Muvaffaqiyatli yaratildi",
      data: {
        title: tozalanganTitle
      }
    });
  });

  return app;
}