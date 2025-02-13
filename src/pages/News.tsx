import { useEffect, useState } from "react";
import { NewsType } from "../helper/NewsType";
import { timeAgo } from "../helper/Function";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";

export default function News() {
  const navigate = useNavigate();

  const [news, setNews] = useState<NewsType[]>([]);
  useEffect(() => {
    fetch("http://localhost:8000/api/news")
      .then((res) => res.json())
      .then((data) => setNews(data.data));
  }, []);
  const [timeAgoList, setTimeAgoList] = useState<string[]>([]);

  useEffect(() => {
    function updateTime() {
      setTimeAgoList(news.map((item) => timeAgo(item.created_at)));
    }

    updateTime();
    const interval = setInterval(updateTime, 60000);

    return () => clearInterval(interval);
  }, [news]);

  return (
    <div className="w-11/12 md:w-4/6 py-20 md:py-16 mx-auto font-urbanist">
      <div className="flex w-full justify-between items-center mb-3">
        <h1 className="text-3xl 2xl:text-4xl text-black">
          Artikel & Berita Terkini
        </h1>
        <a href="" className="py-1 px-2 rounded-md border-black border shadow-[3px_3px_0px_rgb(0,0,0)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px]">Unggah Artikel</a>
      </div>
      <hr />
      <div className="flex flex-col w-full mt-10 gap-5 md:gap-8">
        {news.map((item, index) => (
          <div key={index} className="flex flex-row w-full gap-3 md:gap-5">
            <img
              src={item.image}
              alt={item.title}
              className="object-cover h-24 md:h-36 2xl:h-48 md:aspect-video aspect-4/3 rounded shadow-md shadow-black"
            />
            <div className="flex flex-col gap-2 -mt-2 md:-mt-1">
              <a
                href={"/artikel/" + item.slug}
                className="text-lg md:text-xl 2xl:text-2xl text-black line-clamp-3 md:line-clamp-1 hover:underline"
              >
                {item.title}
              </a>
              <p className="absolute -top-96 md:static text-gray-700 2xl:text-lg line-clamp-3 2xl:line-clamp-4">
                {item.content}
              </p>
              <p className="text-gray-500 text-sm 2xl:text-base -mt-1 md:mt-auto">
                {timeAgoList[index] || "Memuat..."}
              </p>
            </div>
          </div>
        ))}
      </div>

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
