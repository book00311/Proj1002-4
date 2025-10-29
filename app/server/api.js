import express from "express";
import cors from "cors";
import admin from "firebase-admin";
import serviceAccount from "./firebase/prog1-6df31-firebase-adminsdk-fbsvc-03687e91ec.json" with { type: "json" };

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// 🔹 Collection: Review
const reviewCol = db.collection("Review");

// 📍 ดึงรีวิวทั้งหมด
app.get("/api/reviews", async (req, res) => {
  try {
    const snapshot = await reviewCol.get();
    const reviews = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📍 เพิ่มรีวิวใหม่
app.post("/api/reviews", async (req, res) => {
  try {
    const data = req.body;
    if (!data.MovieTitle || !data.Comment || !data.ReviewName || !data.Rating) {
      return res.status(400).json({ error: "กรุณากรอกข้อมูลให้ครบ" });
    }

    const docRef = await reviewCol.add(data);
    res.status(201).json({ id: docRef.id, ...data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📍 แก้ไขรีวิว
app.put("/api/reviews/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await reviewCol.doc(id).update(req.body);
    res.json({ id, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📍 ลบรีวิว
app.delete("/api/reviews/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await reviewCol.doc(id).delete();
    res.json({ message: "ลบรีวิวเรียบร้อย" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
