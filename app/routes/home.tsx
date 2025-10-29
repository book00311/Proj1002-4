import { useEffect, useState } from "react";

type Review = {
  id?: string;
  MovieTitle: string;
  Comment: string;
  Rating: number | string;
  ReviewName: string;
};

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState<Review>({
    MovieTitle: "",
    Comment: "",
    Rating: "",
    ReviewName: "",
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  // 🔹 ดึงข้อมูลทั้งหมด
  const fetchReviews = async () => {
    const res = await fetch("http://localhost:3001/api/reviews");
    const data = await res.json();
    setReviews(data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // 🔹 เพิ่ม / แก้ไขรีวิว
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:3001/api/reviews/${editingId}`
      : "http://localhost:3001/api/reviews";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ MovieTitle: "", Comment: "", Rating: "", ReviewName: "" });
    setEditingId(null);
    fetchReviews();
    setShowForm(false);
  };

  // 🔹 ลบรีวิว
  const handleDelete = async (id: string) => {
    if (confirm("แน่ใจว่าต้องการลบรีวิวนี้?")) {
      await fetch(`http://localhost:3001/api/reviews/${id}`, { method: "DELETE" });
      fetchReviews();
    }
  };

  // 🔹 แก้ไขรีวิว
  const handleEdit = (review: Review) => {
    setForm(review);
    setEditingId(review.id || null);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-[#0c0f17] text-white p-8 font-sans">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        รีวิวภาพยนตร์ 🎬
      </h1>

      {/* ปุ่มเปิด/ปิดฟอร์ม */}
      <button
        onClick={() => setShowForm(!showForm)}
        className={`px-4 py-2 rounded-md font-semibold transition-all ${
          showForm ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {showForm ? "ปิดฟอร์ม" : "เปิดฟอร์ม"}
      </button>

      {/* ฟอร์มเพิ่มรีวิว */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 w-full max-w-sm bg-[#141826] border border-gray-700 rounded-lg p-6 shadow-lg"
        >
          <h2 className="text-lg font-semibold mb-4">
            {editingId ? " แก้ไขรีวิว" : " เพิ่มรีวิวใหม่"}
          </h2>

          <div className="mb-3">
            <label className="block mb-1 text-gray-300">ชื่อภาพยนตร์</label>
            <input
              type="text"
              value={form.MovieTitle}
              onChange={(e) => setForm({ ...form, MovieTitle: e.target.value })}
              className="w-full p-2 rounded bg-[#1e2233] border border-gray-600 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div className="mb-3">
            <label className="block mb-1 text-gray-300">ความคิดเห็น</label>
            <textarea
              value={form.Comment}
              onChange={(e) => setForm({ ...form, Comment: e.target.value })}
              className="w-full p-2 rounded bg-[#1e2233] border border-gray-600 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div className="mb-3">
            <label className="block mb-1 text-gray-300">คะแนน (1–5)</label>
            <input
              type="number"
              min="1"
              max="5"
              value={form.Rating}
              onChange={(e) => setForm({ ...form, Rating: e.target.value })}
              className="w-full p-2 rounded bg-[#1e2233] border border-gray-600 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 text-gray-300">ชื่อผู้รีวิว</label>
            <input
              type="text"
              value={form.ReviewName}
              onChange={(e) => setForm({ ...form, ReviewName: e.target.value })}
              className="w-full p-2 rounded bg-[#1e2233] border border-gray-600 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition-colors w-full font-semibold"
          >
             {editingId ? "บันทึกการแก้ไข" : "บันทึกรีวิว"}
          </button>
        </form>
      )}

      {/* ตารางรีวิว */}
      <table className="w-full mt-8 border-collapse text-sm">
        <thead>
          <tr className="bg-[#1a1e2d] text-gray-200">
            <th className="p-3 text-left">ชื่อภาพยนตร์</th>
            <th className="p-3 text-left">ความคิดเห็น</th>
            <th className="p-3 text-center">คะแนน</th>
            <th className="p-3 text-left">ชื่อผู้รีวิว</th>
            <th className="p-3 text-center">การจัดการ</th>
          </tr>
        </thead>
        <tbody>
          {reviews.length > 0 ? (
            reviews.map((r) => (
              <tr key={r.id} className="border-b border-gray-800 hover:bg-[#181c27]">
                <td className="p-3">{r.MovieTitle}</td>
                <td className="p-3">{r.Comment}</td>
                <td className="p-3 text-center">{r.Rating}</td>
                <td className="p-3">{r.ReviewName}</td>
                <td className="p-3 text-center space-x-2">
                  <button
                    onClick={() => handleEdit(r)}
                    className="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500"
                  >
                    แก้ไข
                  </button>
                  <button
                    onClick={() => handleDelete(r.id!)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center text-gray-500 p-4">
                ไม่มีรีวิวในระบบ
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <p className="text-gray-400 mt-4">
        จำนวนทั้งหมด {reviews.length} รายการ
      </p>
    </div>
  );
}
