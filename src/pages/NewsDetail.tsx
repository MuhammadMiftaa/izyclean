import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { NewsType } from "../helper/NewsType";
import { formatUploadDate } from "../helper/Function";
import { IoIosArrowRoundBack } from "react-icons/io";

export default function NewsDetail() {
  const navigate = useNavigate();
  const { newsSlug } = useParams();
  const [news, setNews] = useState<NewsType | null>(null);
  const [formattedDate, setFormattedDate] = useState<string>("");

  useEffect(() => {
    if (!newsSlug) return;

    fetch(`http://localhost:8000/api/news/${newsSlug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data");
        return res.json();
      })
      .then((data) => {
        setNews(data.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [newsSlug]);

  useEffect(() => {
    if (news?.created_at) {
      setFormattedDate(formatUploadDate(news.created_at));
    }
  }, [news?.created_at]);

  if (!news) {
    return (
      <div className="w-11/12 md:w-4/6 py-20 md:py-16 mx-auto font-urbanist text-center">
        <p className="text-gray-500 text-lg">Memuat artikel...</p>
      </div>
    );
  }

  return (
    <div className="w-11/12 md:w-4/6 py-20 md:py-16 mx-auto font-urbanist">
      <h1 className="text-2xl md:text-4xl 2xl:text-5xl font-bold text-black">
        {news.title}
      </h1>
      <hr />
      <img
        src={news.image}
        alt={news.title}
        className="object-cover w-full aspect-video rounded shadow-md shadow-black mt-10"
      />
      <p className="text-gray-500 text-sm 2xl:text-lg mt-5">{formattedDate}</p>
      <p className="text-black text-lg 2xl:text-2xl mt-5">{news.content}</p>

      {/* Back Button */}
      <button
        className="p-1 rounded-full aspect-square bg-transparent duration-300 bg-white md:bg-transparent hover:bg-white hover:text-black text-4xl 2xl:text-5xl fixed top-4 left-4 z-50 cursor-pointer border md:border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] hover:border-black"
        onClick={() => navigate(-1)}
      >
        <IoIosArrowRoundBack />
      </button>
    </div>
  );
}
