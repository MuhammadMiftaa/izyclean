import { useEffect, useState } from "react";
import { NewsType } from "../helper/NewsType";
import { timeAgo } from "../helper/Function";
import BackButton from "../components/ui/BackButton";

export default function News() {
  const [news, setNews] = useState<NewsType[]>([]);
  useEffect(() => {
    fetch("https://be-izyclean.primatrans.id/api/news")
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
      <div className="flex w-full flex-col md:flex-row justify-between items-center mb-3">
        <h1 className="text-3xl 2xl:text-4xl text-black">
          Artikel & Berita Terkini
        </h1>
        {/* <a href="/artikel/unggah-artikel" className="py-1 px-2 rounded-md border-black border shadow-[3px_3px_0px_rgb(0,0,0)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px]">Unggah Artikel</a> */}
      </div>
      <hr />
      <div className="flex flex-col w-full mt-10 gap-5 md:gap-8">
        {news.map((item, index) => (
          <div key={index} className="flex flex-row w-full gap-3 md:gap-5">
            <img
              src={`https://res.cloudinary.com/dblibr1t2/image/upload/q_auto,f_auto,w_800/v1745898252/izy-clean-assets/news/${
                item.image.split("news/")[1]
              }.jpg`}
              alt={item.title}
              className="object-cover h-24 md:h-36 2xl:h-48 md:aspect-video aspect-4/3 rounded shadow-md shadow-black"
              loading="lazy"
            />
            <div className="flex flex-col gap-2 -mt-2 md:-mt-1">
              <a
                href={"/artikel/" + item.slug}
                className="text-lg md:text-xl 2xl:text-2xl text-black line-clamp-3 md:line-clamp-1 hover:underline"
              >
                {item.title}
              </a>
              <div
                dangerouslySetInnerHTML={{ __html: item.content || "" }}
                className="absolute -top-96 md:static text-gray-700 2xl:text-lg line-clamp-3 2xl:line-clamp-4"
              />
              <p className="text-gray-500 text-sm 2xl:text-base -mt-1 md:mt-auto">
                {timeAgoList[index] || "Memuat..."}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Back Button */}
      <BackButton />
    </div>
  );
}
