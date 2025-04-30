import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { NewsType } from "../helper/NewsType";
import { formatUploadDate } from "../helper/Function";
import BackButton from "../components/ui/BackButton";

export default function NewsDetail() {
  const { newsSlug } = useParams();
  const [news, setNews] = useState<NewsType | null>(null);
  const [formattedDate, setFormattedDate] = useState<string>("");

  useEffect(() => {
    if (!newsSlug) return;

    fetch(`https://be-izyclean.primatrans.id/api/news-by-slug/${newsSlug}`)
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
        src={`https://res.cloudinary.com/dblibr1t2/image/upload/q_auto,f_auto,w_800/v1745898252/izy-clean-assets/news/${
          news.image.split("news/")[1]
        }.jpg`}
        alt={news.title}
        className="object-cover w-full aspect-video rounded shadow-md shadow-black mt-10"
        loading="lazy"
      />
      <p className="text-gray-500 text-sm 2xl:text-lg mt-5">{formattedDate}</p>
      <div
        dangerouslySetInnerHTML={{ __html: news.content || "" }}
        className="text-black text-lg 2xl:text-2xl mt-5 whitespace-pre-line"
      />

      {/* Back Button */}
      <BackButton />
    </div>
  );
}
