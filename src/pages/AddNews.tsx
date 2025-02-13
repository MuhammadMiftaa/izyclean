import { useState } from "react";
import { toSlug } from "../helper/Function";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/ui/BackButton";

export default function AddNews() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [slug, setSlug] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = { user_id: 1, title, content, image, slug };
    const res = await fetch("http://127.0.0.1:8000/api/create-news", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      alert("Artikel berhasil diunggah");
      navigate("/artikel");
    } else {
      alert("Gagal mengunggah artikel");
    }
  };

  return (
    <div className="w-11/12 md:w-4/6 py-20 md:py-16 mx-auto font-urbanist">
      <h1 className="text-4xl 2xl:text-5xl font-semibold">
        Tambahkan Artikel Baru
      </h1>
      <hr />
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-5 mt-10">
          {image && (
            <img
              className="w-full aspect-video object-cover object-center rounded-xl"
              src={image}
              alt={slug}
            />
          )}
          <input
            onChange={(e) => {
              setTitle(e.target.value);
              setSlug(toSlug(e.target.value));
            }}
            type="text"
            className="text-base 2xl:text-2xl p-3 rounded-md border-2 border-black shadow-[3px_3px_0px_rgb(0,0,0)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] focus:ring-0 focus:ring-secondary focus:border-black focus:outline-none"
            placeholder="Judul Artikel"
          />
          <input
            onChange={(e) => setImage(e.target.value)}
            type="text"
            className="text-base 2xl:text-2xl p-3 rounded-md border-2 border-black shadow-[3px_3px_0px_rgb(0,0,0)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] focus:ring-0 focus:ring-secondary focus:border-black focus:outline-none"
            placeholder="URL Gambar"
          />
          <textarea
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            className="text-base 2xl:text-2xl p-3 rounded-md border-2 border-black shadow-[3px_3px_0px_rgb(0,0,0)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] focus:ring-0 focus:ring-secondary focus:border-black focus:outline-none"
            placeholder="Konten Artikel"
          ></textarea>
          <button
            type="submit"
            className="text-base 2xl:text-2xl p-3 rounded-md bg-black text-white shadow-[3px_3px_0px_rgb(0,0,0)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px]"
          >
            Unggah Artikel
          </button>
        </div>
      </form>

      {/* Back Button */}
      <BackButton />
    </div>
  );
}
