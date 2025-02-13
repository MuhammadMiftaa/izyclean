import { useEffect, useState } from "react";
import { GiVacuumCleaner } from "react-icons/gi";
import { HiBuildingOffice2 } from "react-icons/hi2";
import { IoIosMenu, IoLogoWhatsapp, IoMdClose } from "react-icons/io";
import { PiBroomDuotone } from "react-icons/pi";
import RotatingText from "../components/ui/RotatingText";
import { NewsType } from "../helper/NewsType";
import { IoNewspaperSharp, IoShieldCheckmark } from "react-icons/io5";
import { MdEngineering } from "react-icons/md";
import GradientText from "../components/ui/GradientText";
import { FaCheck } from "react-icons/fa";
import CountUp from "../components/ui/CountUp";
import { timeAgo } from "../helper/Function";
import { menu, services } from "../helper/Variable";
import { Link } from "react-router-dom";
import { FaLocationDot } from "react-icons/fa6";

function Dashboard() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const show = window.scrollY > window.innerHeight - 20;
      setIsScrolled(show);
    };

    document.addEventListener("scroll", handleScroll);
    return () => {
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Fetch to http://localhost:8000/api/news and http://localhost:8000/api/services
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
    <>
      <nav
        aria-label="Main navigation"
        className={`fixed top-0 right-0 left-0 py-5 flex justify-between px-5 md:px-20 items-center z-[999] transition-colors duration-300 ${
          isScrolled ? "bg-white shadow-md" : "bg-black-transparent"
        }`}
      >
        {/* Logo dengan perubahan warna saat scroll */}
        <Link to="/#hero" className={``}>
          <img className="h-10 2xl:h-16" src="/web-logo.png" alt="" />
        </Link>

        {/* Desktop Navigation dengan perubahan warna teks */}
        <ul
          className={`hidden md:flex gap-8 items-center font-urbanist transition-colors duration-300 ${
            isScrolled ? "text-zinc-600" : "text-zinc-400"
          }`}
        >
          {menu.map((item, index) => (
            <li
              key={index}
              className="lg:text-base 2xl:text-2xl relative duration-100 hover:text-secondary after:absolute after:w-0 hover:after:w-full after:duration-300 after:delay-100 after:right-0 after:h-0.5 after:bottom-0 after:bg-secondary"
            >
              <a
                href={item.path}
                className="block py-2"
                aria-label={`Navigasi ke halaman ${item.label}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          className="text-2xl block md:hidden cursor-pointer z-10 relative p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <IoIosMenu
            className={`cursor-pointer duration-300 ${
              isMenuOpen ? "scale-0" : "scale-100"
            }`}
          />
          <IoMdClose
            className={`absolute top-0 duration-300 ${
              isMenuOpen ? "scale-100" : "scale-0"
            }`}
          />
        </button>

        {/* Mobile Navigation */}
        <nav
          aria-label="Mobile navigation"
          className={`md:hidden fixed top-0 bottom-0 w-64 bg-gradient-to-br from-green-100 via-white to-green-100 duration-1000 ease-in-out-back ${
            isMenuOpen ? "right-0" : "-right-64"
          }`}
        >
          <ul className="flex flex-col justify-center items-center text-foreground font-urbanist h-full">
            {menu.map((item, index) => (
              <li key={index} className="w-full text-center">
                <a
                  href={item.path}
                  className="block py-4 hover:bg-secondary w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="w-full h-screen relative">
        <img
          className="w-full h-full object-cover object-top"
          src="https://res.cloudinary.com/dblibr1t2/image/upload/f_webp,q_50,w_1200/v1738563750/izy-clean-assets/byoxijfpufp9uypiitlx.jpg"
          alt="Tim profesional Izy Clean sedang membersihkan ruangan kantor di Surabaya"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black from-10% to-black-transparent">
          <div className="flex items-center justify-center w-full h-full flex-col md:gap-2">
            <h1 className="text-3xl md:text-6xl 2xl:text-8xl font-bold font-urbanist text-white flex items-center gap-3">
              Pasti Bersih.
              <PiBroomDuotone aria-hidden="true" className="text-secondary" />
            </h1>

            <div className="text-3xl md:text-6xl 2xl:text-8xl font-bold font-urbanist text-white flex items-center gap-3">
              <HiBuildingOffice2
                aria-hidden="true"
                className="text-secondary"
              />
              <span className="-pt-2">Selalu</span>
              <RotatingText
                texts={["Cepat.", "Hemat.", "Profesional."]}
                mainClassName="px-3 bg-secondary text-white overflow-hidden py-2 justify-center rounded-lg"
                staggerFrom={"last"}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-1"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2000}
              />
            </div>

            <h2 className="text-sm md:text-lg 2xl:text-2xl font-urbanist text-gray-400 text-center max-w-2xl 2xl:max-w-4xl px-4 mt-3 md:mt-0">
              Layanan kebersihan rumah dan kantor profesional di Surabaya.
              Dikerjakan oleh tim ahli, menggunakan peralatan modern, dan ramah
              lingkungan.
            </h2>

            <div className="flex font-urbanist gap-3 md:text-xl mt-6 font-semibold">
              <a
                href="#services"
                className="py-2 2xl:py-3 px-5 2xl:px-7 text-base 2xl:text-3xl rounded-full bg-secondary text-white flex items-center gap-2 md:gap-4"
                type="button"
              >
                Lihat Layanan
                <GiVacuumCleaner className="text-white" />
              </a>
              <a
                href="https://wa.me/6282298015357"
                className="py-2 2xl:py-3 px-5 2xl:px-7 text-base 2xl:text-3xl rounded-full  bg-gradient-to-br from-green-300 via-green-100 to-white text-black flex items-center gap-2 md:gap-4"
                type="button"
              >
                Hubungi Kami
                <IoLogoWhatsapp className="text-green-500" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="w-full px-4 md:px-24 pt-32 pb-16">
        <h1 className="font-urbanist text-xl md:text-3xl 2xl:text-5xl font-semibold text-black flex items-center gap-2">
          <IoNewspaperSharp />
          Berita & Tips Terbaru dari Izy Clean
        </h1>
        <div className="h-0.5 w-full bg-secondary rounded-full" />
        <div className="grid grid-cols-2 md:grid-cols-4 justify-between gap-4 md:gap-7 mt-4 font-urbanist">
          {news.map((item, index) => (
            <div key={index} className="grow w-full">
              <img
                className="rounded-xl aspect-video object-cover"
                src={item.image.replace("q_80,w_1200", "q_50,w_600")}
                alt={item.slug.split("-").join(" ")}
              />
              <h2 className="font-bold text-black text-lg line-clamp-2 hover:underline duration-100 cursor-pointer">
                {item.title}
              </h2>
              <p className="text-sm text-zinc-800 line-clamp-4 tracking-wide">
                {item.content}
              </p>
              <h3 className="mt-3 text-xs text-right text-zinc-700 font-light">
                {timeAgoList[index] || "Memuat..."}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Service Section */}
      <section
        id="services"
        className="w-full bg-white px-4 md:px-24 pt-24 pb-12"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center font-urbanist">
          <h1 className="text-2xl sm:text-3xl md:text-5xl 2xl:text-6xl font-semibold basis-1/2 text-black relative">
            Layanan Kebersihan Lengkap
            <span className="absolute ml-2 text-secondary">
              <MdEngineering className="" />
            </span>
          </h1>
          <h2 className="basis-1/2 text-zinc-700 text-sm md:text-base 2xl:text-xl tracking-wide mt-3 md:tracking-normal md:mt-0">
            Dari Home Cleaning hingga Office Cleaning – Percayakan Kebersihan
            Hunian, Kos, Apartemen, dan Kantor Anda pada Tenaga Ahli Kami. Hasil
            Steril, Waktu Anda Lebih Produktif!
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 mt-5 md:mt-20 gap-4 md:gap-12">
          {services &&
            services.map((service, index) => (
              <div
                key={index}
                className="flex flex-col h-full font-urbanist bg-gradient-to-br from-green-200 via-green-50 to-green-200 rounded-xl p-4 md:p-8 relative"
              >
                <img
                  className="rounded-xl w-full aspect-video object-cover"
                  src={service.image.replace("q_80,w_1200", "q_50,w_600")}
                  alt="Tim profesional Izy Clean sedang membersihkan ruangan kantor di Surabaya"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="flex flex-col md:flex-row w-full justify-between py-5 items-start md:items-center">
                  <h3 className="text-2xl md:text-3xl 2xl:text-4xl font-bold text-black">
                    <GradientText
                      colors={[
                        "#40ffaa",
                        "#4079ff",
                        "#40ffaa",
                        "#4079ff",
                        "#40ffaa",
                      ]}
                      animationSpeed={3}
                      showBorder={false}
                      className="custom-class"
                    >
                      {service.name}
                    </GradientText>
                  </h3>
                  <h4 className="py-1 px-3 text-base md:text-xl 2xl:text-2xl flex items-center gap-2 bg-gradient-to-br from-gray-200 via-white to-gray-200 w-fit rounded-full font-semibold">
                    <span>
                      <FaCheck
                        className={`text-base p-1 ${
                          service.type === "Pindahan"
                            ? "bg-orange-400"
                            : service.type === "Indoor"
                            ? "bg-green-500"
                            : "bg-red-500"
                        } rounded-full`}
                      />
                    </span>
                    {service.type}
                  </h4>
                </div>
                <p className="text-sm md:text-base 2xl:text-xl font-semibold text-zinc-800 mb-6">
                  {service.description}
                </p>
                <a
                  href={`/services/${service.name
                    .toLowerCase()
                    .replace(/ /g, "-")}`}
                  type="button"
                  className="rounded-xl text-base md:text-lg 2xl:text-2xl mt-auto text-green-200 bg-gradient-to-br from-green-800 via-black to-green-800 focus:ring-4 focus:outline-none focus:ring-green-300 shadow-lg hover:text-green-400  hover:shadow-green-600 duration-300 shadow-green-500/50 font-medium px-5 py-2.5 text-center me-2 mb-2"
                >
                  Lihat Selengkapnya
                </a>
              </div>
            ))}
        </div>
      </section>

      {/* Why Us Section */}
      <section className="flex flex-col items-center pt-20 pb-28 font-urbanist">
        <IoShieldCheckmark className="text-4xl sm:text-6xl md:text-9xl text-green-300" />
        <h2 className="text-lg md:text-3xl text-zinc-600 mt-3 md:mt-8">
          Mengapa Memilih Kami?
        </h2>
        <div className="h-0.5 md:h-1 w-10 mt-2 md:mt-4 bg-secondary" />
        <h1 className="text-black text-center text-3xl sm:text-4xl md:text-6xl mt-4 font-light">
          Lebih dari Sekadar Bersih:
        </h1>
        <h3 className="text-center text-3xl sm:text-4xl md:text-6xl text-black font-semibold relative after:content-[''] after:absolute after:w-[17rem] after:md:w-[29rem] after:h-10 after:md:h-20 after:rounded-xl after:bg-gradient-to-r after:from-green-400 after:to-green-300 after:right-16 after:md:-right-4 after:top-9 after:md:-top-1.5 after:-z-10 after:-skew-x-12">
          Komitmen Kami untuk Kepuasan Anda.
        </h3>
        <div className="flex flex-col md:flex-row items-start justify-center mt-10 md:mt-16 gap-8 md:gap-5">
          <div className="w-56 h-fit flex flex-col items-center">
            <h4 className="text-4xl md:text-6xl font-semibold text-black">
              <CountUp
                from={0}
                to={75}
                separator=","
                direction="up"
                duration={1}
                className="text-4xl md:text-6xl font-bold text-black"
              />
              %
            </h4>
            <h5 className="text-sm md:text-base 2xl:text-xl text-center">
              Pelanggan Merekomendasikan.
            </h5>
          </div>
          <div className="w-56 h-fit flex flex-col items-center">
            <h4 className="text-4xl md:text-6xl font-semibold text-black">
              <CountUp
                from={0}
                to={500}
                separator=","
                direction="up"
                duration={1}
                className="text-4xl md:text-6xl font-bold text-black"
              />
              +
            </h4>
            <h5 className="text-sm md:text-base 2xl:text-xl text-center">
              Jam Pelatihan Tim.
            </h5>
          </div>
          <div className="w-56 h-fit flex flex-col items-center">
            <h4 className="text-4xl md:text-6xl font-semibold text-black">
              <CountUp
                from={0}
                to={100}
                separator=","
                direction="up"
                duration={1}
                className="text-4xl md:text-6xl font-bold text-black"
              />
              %
            </h4>
            <h5 className="text-sm md:text-base 2xl:text-xl text-center">
              Garansi Kepuasan.
            </h5>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="font-urbanist flex flex-col items-center py-10 px-4 md:px-20 mb-16"
      >
        <h1 className="uppercase font-black text-secondary text-sm md:text-base 2xl:text-2xl">
          Tentang Izy Clean
        </h1>
        <div className="w-20 mt-2 h-0.5 bg-gradient-to-r from-green-400 to-blue-500" />
        <h2 className="font-bold text-black text-3xl md:text-5xl 2xl:text-6xl mt-3 mb-5">
          Apa Izy Clean itu?
        </h2>
        <p className="text-zinc-800 text-center tracking-wide md:tracking-normal text-sm md:text-lg 2xl:text-2xl mt-4 w-4/5">
          <span className="font-black relative after:content-[''] after:absolute after:-bottom-1 after:2xl:bottom-0 after:h-6 after:md:h-7 after:-left-2 after:-right-6 after:-skew-x-12 after:bg-gradient-to-r after:from-secondary after:to-white after:-z-10">
            Izy Clean
          </span>{" "}
          hadir sebagai solusi mudah untuk kebutuhan kebersihan Anda. Kami
          menyediakan layanan kebersihan profesional yang praktis dan terbaik
          untuk Anda. Dengan tim yang berpengalaman dan terpercaya, kami
          memastikan setiap layanan yang kami berikan memenuhi standar
          kebersihan yang tinggi.
        </p>

        <p className="text-zinc-800 text-center tracking-wide md:tracking-normal text-sm md:text-lg 2xl:text-2xl mt-4 w-4/5">
          Kami percaya kebersihan adalah kunci kenyamanan dan produktivitas.
          Oleh karena itu, layanan kami dirancang untuk memberikan hasil yang
          maksimal secara efisien. Kami berkomitmen untuk membangun hubungan
          jangka panjang dengan cara mendengarkan kebutuhan Anda dan memenuhinya
          melalui berbagai layanan kebersihan.
        </p>

        <p className="text-zinc-800 text-center tracking-wide md:tracking-normal text-sm md:text-lg 2xl:text-2xl mt-4 w-4/5">
          Percayakan kepada kami untuk menciptakan ruang yang bersih dan nyaman,
          karena Anda dan keluarga layak mendapatkan{" "}
          <span className="block md:inline font-black relative after:content-[''] after:absolute after:md:-bottom-1 after:2xl:bottom-0 after:h-6 after:md:h-7 after:-left-10 after:-right-2 after:-skew-x-12 after:bg-gradient-to-l after:from-secondary after:to-white after:-z-10">
            pelayanan kebersihan terbaik.
          </span>
        </p>
        <div className="flex flex-col md:flex-row items-center md:items-start px-4 md:px-0 gap-10 mt-20 w-full">
          <div className="basis-1/2 relative h-fit">
            <h3 className="font-bold text-2xl md:text-4xl 2xl:text-6xl text-black relative after:content-[''] after:absolute after:-bottom-1 after:h-9 after:2xl:h-12 after:-left-2 after:w-40 after:-skew-x-12 after:bg-gradient-to-r after:from-secondary after:to-white after:-z-10">
              Visi Izy Clean
            </h3>
            <p className="text-sm font-semibold md:text-base 2xl:text-2xl tracking-wide md:tracking-normal text-zinc-800 mt-4 w-4/5">
              Izy Clean membantu menyediakan lingkungan yang bersih, nyaman, dan
              lebih sehat untuk pelanggan kami melalui berbagai layanan
              kebersihan dengan standar terbaik di industri.
            </p>
            <div className="absolute -bottom-4 left-0 h-0.5 w-16 bg-zinc-400" />
          </div>
          <div className="basis-1/2 relative">
            <h3 className="font-bold text-2xl md:text-4xl 2xl:text-6xl text-black relative after:content-[''] after:absolute after:-bottom-1 after:h-9 after:2xl:h-12 after:-left-2 after:w-40 after:-skew-x-12 after:bg-gradient-to-r after:from-secondary after:to-white after:-z-10">
              Misi Izy Clean
            </h3>
            <ul className="text-sm font-semibold md:text-base 2xl:text-2xl text-zinc-800 mt-4 tracking-wide md:tracking-normal">
              <li>
                Menyediakan layanan kebersihan yang profesional dan terpercaya.{" "}
              </li>
              <li>
                Mengutamakan kemudahan kepada pelanggan melalui proses yang
                cepat, mudah, dan praktis.
              </li>
              <li>
                Memberikan dampak positif terhadap kualitas kehidupan pelanggan
                melalui lingkungan yang bersih dan sehat.{" "}
              </li>
              <li>
                Menjamin kepuasan pelanggan melalui pelayanan yang handal dan
                efisien.
              </li>
            </ul>
            <div className="absolute -bottom-4 left-0 h-0.5 w-16 bg-zinc-400" />
          </div>
        </div>
      </section>

      {/* Location Section */}
      {/* <section
        id="location"
        className="bg-gradient-to-br from-green-400 via-secondary to-secondary px-4 md:px-20 pt-6 pb-12 md:pt-24 md:pb-24 flex flex-col mt-8 relative font-urbanist"
      >
        <div className="w-3/4">
          <h1 className="text-3xl md:text-7xl font-light text-black">
            Datang Langsung ke Kantor{" "}
            <span className="font-medium">IzyClean</span> Surabaya
          </h1>
          <div className="h-0.5 w-24 bg-black my-4 md:my-10 ml-3" />
          <h2 className="text-lg md:text-3xl text-black">
            Jl. Perak Timur No.68A, Perak Tim., Kec. Pabean Cantikan, Surabaya,
            Jawa Timur 60164, Indonesia
          </h2>
        </div>
        <div className="p-2 border-2 border-white shadow-md shadow-black rounded-3xl w-full md:w-fit mt-4 md:absolute top-0 md:top-1/2 md:-translate-y-1/2 right-20">
          <iframe
            className="rounded-2xl md:aspect-square w-full md:w-56 h-32 md:h-56 2xl:h-80 2xl:w-80"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.38172294004858!2d112.73052198460823!3d-7.228570390998998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7f90004b9cc85%3A0x4197ed3856559bb3!2sPrima%20Jaya%20Sembada!5e0!3m2!1sid!2sid&z=15"
            width="250"
            height="250"
            loading="lazy"
          />
        </div>
      </section> */}

      {/* Contact Section */}
      {/* <section id="contact" className="bg-secondary pb-24 px-2">
        <div className="flex bg-white px-12 rounded-2xl w-[95%] 2xl:w-3/4 pt-12 shadow-md shadow-black mx-auto justify-between relative overflow-hidden">
          <img
            className="w-80 h-auto object-contain"
            src={
              "https://res.cloudinary.com/dblibr1t2/image/upload/f_webp,q_50,w_600/v1738653389/izy-clean-assets/yvumgelm4qchewlyj6z8.png"
            }
            alt="Konsultasi Jasa Cleaning Service di Surabaya"
          />
          <div className="flex flex-col items-center gap-2 md:gap-6 justify-end md:justify-center bg-gradient-to-t from-white to-transparent absolute sm:static bottom-0 right-0 left-0 top-0 py-6">
            <div className="flex flex-col font-urbanist items-center text-black">
              <h1 className="text-4xl 2xl:text-5xl font-light hidden sm:block">
                Hubungi Gratis via WhatsApp
              </h1>
              <a
                href="https://wa.me/6282298015357"
                className="text-xl mt-2 py-2 px-5 rounded-full shadow-md shadow-black bg-gradient-to-br from-green-300 via-green-100 to-white text-black flex items-center gap-2 md:gap-4"
                type="button"
              >
                <IoLogoWhatsapp className="text-green-500" />
                <span className="">+62-811-9911-9191</span>
              </a>
            </div>
            <div className="flex flex-col font-urbanist items-center text-black">
              <h2 className="text-4xl 2xl:text-5xl font-light hidden sm:block">
                Kunjungi Sosial Media Izy Clean
              </h2>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.instagram.com/izycleansurabaya"
                  className="text-lg mt-2 py-2 px-5 rounded-full shadow-md shadow-black bg-gradient-to-br from-purple-400 via-orange-200 to-white text-black flex items-center gap-2 md:gap-4"
                  type="button"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="30"
                    height="30"
                    viewBox="0 0 2499.899999999999 2500"
                  >
                    <defs>
                      <radialGradient
                        id="a"
                        cx="332.14"
                        cy="2511.81"
                        r="3263.54"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset=".09" stopColor="#fa8f21" />
                        <stop offset=".78" stopColor="#d82d7e" />
                      </radialGradient>
                      <radialGradient
                        id="b"
                        cx="1516.14"
                        cy="2623.81"
                        r="2572.12"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop
                          offset=".64"
                          stopColor="#8c3aaa"
                          stopOpacity="0"
                        />
                        <stop offset="1" stopColor="#8c3aaa" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M833.4 1250c0-230.11 186.49-416.7 416.6-416.7s416.7 186.59 416.7 416.7-186.59 416.7-416.7 416.7-416.6-186.59-416.6-416.7m-225.26 0c0 354.5 287.36 641.86 641.86 641.86s641.86-287.36 641.86-641.86S1604.5 608.14 1250 608.14 608.14 895.5 608.14 1250m1159.13-667.31a150 150 0 1 0 150.06-149.94h-.06a150.07 150.07 0 0 0-150 149.94M745 2267.47c-121.87-5.55-188.11-25.85-232.13-43-58.36-22.72-100-49.78-143.78-93.5s-70.88-85.32-93.5-143.68c-17.16-44-37.46-110.26-43-232.13-6.06-131.76-7.27-171.34-7.27-505.15s1.31-373.28 7.27-505.15c5.55-121.87 26-188 43-232.13 22.72-58.36 49.78-100 93.5-143.78s85.32-70.88 143.78-93.5c44-17.16 110.26-37.46 232.13-43 131.76-6.06 171.34-7.27 505-7.27s373.28 1.31 505.15 7.27c121.87 5.55 188 26 232.13 43 58.36 22.62 100 49.78 143.78 93.5s70.78 85.42 93.5 143.78c17.16 44 37.46 110.26 43 232.13 6.06 131.87 7.27 171.34 7.27 505.15s-1.21 373.28-7.27 505.15c-5.55 121.87-25.95 188.11-43 232.13-22.72 58.36-49.78 100-93.5 143.68s-85.42 70.78-143.78 93.5c-44 17.16-110.26 37.46-232.13 43-131.76 6.06-171.34 7.27-505.15 7.27s-373.28-1.21-505-7.27M734.65 7.57c-133.07 6.06-224 27.16-303.41 58.06C349 97.54 279.38 140.35 209.81 209.81S97.54 349 65.63 431.24c-30.9 79.46-52 170.34-58.06 303.41C1.41 867.93 0 910.54 0 1250s1.41 382.07 7.57 515.35c6.06 133.08 27.16 223.95 58.06 303.41 31.91 82.19 74.62 152 144.18 221.43S349 2402.37 431.24 2434.37c79.56 30.9 170.34 52 303.41 58.06C868 2498.49 910.54 2500 1250 2500s382.07-1.41 515.35-7.57c133.08-6.06 223.95-27.16 303.41-58.06 82.19-32 151.86-74.72 221.43-144.18s112.18-139.24 144.18-221.43c30.9-79.46 52.1-170.34 58.06-303.41 6.06-133.38 7.47-175.89 7.47-515.35s-1.41-382.07-7.47-515.35c-6.06-133.08-27.16-224-58.06-303.41-32-82.19-74.72-151.86-144.18-221.43S2150.95 97.54 2068.86 65.63c-79.56-30.9-170.44-52.1-303.41-58.06C1632.17 1.51 1589.56 0 1250.1 0S868 1.41 734.65 7.57"
                      fill="url(#a)"
                    />
                    <path
                      d="M833.4 1250c0-230.11 186.49-416.7 416.6-416.7s416.7 186.59 416.7 416.7-186.59 416.7-416.7 416.7-416.6-186.59-416.6-416.7m-225.26 0c0 354.5 287.36 641.86 641.86 641.86s641.86-287.36 641.86-641.86S1604.5 608.14 1250 608.14 608.14 895.5 608.14 1250m1159.13-667.31a150 150 0 1 0 150.06-149.94h-.06a150.07 150.07 0 0 0-150 149.94M745 2267.47c-121.87-5.55-188.11-25.85-232.13-43-58.36-22.72-100-49.78-143.78-93.5s-70.88-85.32-93.5-143.68c-17.16-44-37.46-110.26-43-232.13-6.06-131.76-7.27-171.34-7.27-505.15s1.31-373.28 7.27-505.15c5.55-121.87 26-188 43-232.13 22.72-58.36 49.78-100 93.5-143.78s85.32-70.88 143.78-93.5c44-17.16 110.26-37.46 232.13-43 131.76-6.06 171.34-7.27 505-7.27s373.28 1.31 505.15 7.27c121.87 5.55 188 26 232.13 43 58.36 22.62 100 49.78 143.78 93.5s70.78 85.42 93.5 143.78c17.16 44 37.46 110.26 43 232.13 6.06 131.87 7.27 171.34 7.27 505.15s-1.21 373.28-7.27 505.15c-5.55 121.87-25.95 188.11-43 232.13-22.72 58.36-49.78 100-93.5 143.68s-85.42 70.78-143.78 93.5c-44 17.16-110.26 37.46-232.13 43-131.76 6.06-171.34 7.27-505.15 7.27s-373.28-1.21-505-7.27M734.65 7.57c-133.07 6.06-224 27.16-303.41 58.06C349 97.54 279.38 140.35 209.81 209.81S97.54 349 65.63 431.24c-30.9 79.46-52 170.34-58.06 303.41C1.41 867.93 0 910.54 0 1250s1.41 382.07 7.57 515.35c6.06 133.08 27.16 223.95 58.06 303.41 31.91 82.19 74.62 152 144.18 221.43S349 2402.37 431.24 2434.37c79.56 30.9 170.34 52 303.41 58.06C868 2498.49 910.54 2500 1250 2500s382.07-1.41 515.35-7.57c133.08-6.06 223.95-27.16 303.41-58.06 82.19-32 151.86-74.72 221.43-144.18s112.18-139.24 144.18-221.43c30.9-79.46 52.1-170.34 58.06-303.41 6.06-133.38 7.47-175.89 7.47-515.35s-1.41-382.07-7.47-515.35c-6.06-133.08-27.16-224-58.06-303.41-32-82.19-74.72-151.86-144.18-221.43S2150.95 97.54 2068.86 65.63c-79.56-30.9-170.44-52.1-303.41-58.06C1632.17 1.51 1589.56 0 1250.1 0S868 1.41 734.65 7.57"
                      fill="url(#b)"
                    />
                  </svg>
                  <span className="hidden sm:block">@izycleansurabaya</span>
                </a>
                <a
                  href="https://tiktok.com/@izycleansurabaya"
                  className="text-lg mt-2 py-2 px-5 rounded-full shadow-md shadow-black bg-gradient-to-br from-cyan-400 via-white to-purple-300 text-black flex items-center gap-2 md:gap-4"
                  type="button"
                >
                  <svg
                    height="30"
                    viewBox="-58.35000000000002 -186.70564362582354 2548.289756960746 2538.849821747569"
                    width="30"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g fill="#25f4ee">
                      <path d="M779.38 890.55v-88.12a650.81 650.81 0 0 0-92.45-7.94c-299.8-.64-565.22 193.64-655.25 479.6S47.92 1871.34 294 2042.56a684.7 684.7 0 0 1 485.36-1152z" />
                      <path d="M796 1888.72c167.62-.23 305.4-132.28 312.74-299.74V94.62h273A512.17 512.17 0 0 1 1373.8 0h-373.41v1492.92c-6.21 168.31-144.32 301.63-312.74 301.9a317.76 317.76 0 0 1-144.45-36.11A313.48 313.48 0 0 0 796 1888.72zM1891.66 601.64v-83.06a509.85 509.85 0 0 1-282.4-85.22 517.79 517.79 0 0 0 282.4 168.28z" />
                    </g>
                    <path
                      d="M1609.26 433.36a514.19 514.19 0 0 1-127.84-339.47h-99.68a517.16 517.16 0 0 0 227.52 339.47zM686.93 1167.9a313.46 313.46 0 0 0-144.46 590.81A312.75 312.75 0 0 1 796 1262.51a329.69 329.69 0 0 1 92.44 14.49V897.05a654.77 654.77 0 0 0-92.44-7.22h-16.62v288.9a321.13 321.13 0 0 0-92.45-10.83z"
                      fill="#fe2c55"
                    />
                    <path
                      d="M1891.66 601.64v288.91a886.23 886.23 0 0 1-517.86-168.29v759.1c-.8 378.78-308.09 685.43-686.87 685.43A679.65 679.65 0 0 1 294 2042.56 685.43 685.43 0 0 0 1481.42 1576V819.05A887.71 887.71 0 0 0 2000 985.17v-372a529.59 529.59 0 0 1-108.34-11.53z"
                      fill="#fe2c55"
                    />
                    <path d="M1373.8 1481.36v-759.1a886.11 886.11 0 0 0 518.58 166.12v-288.9a517.87 517.87 0 0 1-283.12-166.12 517.16 517.16 0 0 1-227.52-339.47h-273V1589a313.46 313.46 0 0 1-567 171.17 313.46 313.46 0 0 1 144.46-590.83 321.35 321.35 0 0 1 92.45 14.45V894.88A684.71 684.71 0 0 0 293.29 2050.5a679.65 679.65 0 0 0 393.64 116.29c378.78 0 686.07-306.65 686.87-685.43z" />
                  </svg>
                  <span className="hidden sm:block">@izycleansurabaya</span>
                </a>
                <a
                  href="https://www.youtube.com/@izycleansurabaya"
                  className="text-lg mt-2 py-2 px-5 rounded-full shadow-md shadow-black bg-gradient-to-br from-red-300 via-white to-white text-black flex items-center gap-2 md:gap-4"
                  type="button"
                >
                  <svg
                    height="30"
                    viewBox="5.24 13.434 54.049 37.945"
                    width="30"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="m41.272 31.81c-4.942-2.641-9.674-5.069-14.511-7.604v15.165c5.09-2.767 10.455-5.301 14.532-7.561z"
                      fill="#fff"
                    />
                    <path
                      d="m41.272 31.81c-4.942-2.641-14.511-7.604-14.511-7.604l12.758 8.575c.001 0-2.324 1.289 1.753-.971z"
                      fill="#e8e0e0"
                    />
                    <path
                      d="m27.691 51.242c-10.265-.189-13.771-.359-15.926-.803-1.458-.295-2.725-.95-3.654-1.9-.718-.719-1.289-1.816-1.732-3.338-.38-1.268-.528-2.323-.739-4.9-.323-5.816-.4-10.571 0-15.884.33-2.934.49-6.417 2.682-8.449 1.035-.951 2.239-1.563 3.591-1.816 2.112-.401 11.11-.718 20.425-.718 9.294 0 18.312.317 20.426.718 1.689.317 3.273 1.267 4.203 2.492 2 3.146 2.035 7.058 2.238 10.118.084 1.458.084 9.737 0 11.195-.316 4.836-.57 6.547-1.288 8.321-.444 1.12-.823 1.711-1.479 2.366a7.085 7.085 0 0 1 -3.76 1.922c-8.883.668-16.426.813-24.987.676zm13.603-19.432c-4.942-2.641-9.674-5.09-14.511-7.625v15.166c5.09-2.767 10.456-5.302 14.532-7.562z"
                      fill="#cd201f"
                    />
                  </svg>
                  <span className="hidden sm:block">@izycleansurabaya</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Footer */}
      <footer id="contact" className="w-full mt-24 bg-primary">
        <div className="flex flex-col px-6 md:px-14">
          <div className="flex flex-col md:flex-row pt-6 md:py-16 justify-between">
            <div className="flex flex-col font-urbanist -mt-2 pr-20">
              <div className="flex justify-start items-center mt-4">
                <img className="h-12" src="/footer-logo.png" alt="" />
              </div>

              <div className="flex items-center gap-2 text-primary mt-5 text-white">
                <FaLocationDot />
                <p>
                  Jl. Perak Timur No.68A, Perak Tim., Kec. Pabean Cantikan,
                  Surabaya, Jawa Timur, 60164, Indonesia
                </p>
              </div>
              <button className="flex items-center gap-2 text-primary mt-3 text-white">
                <IoLogoWhatsapp />
                <a
                  className="hover:underline"
                  href="https://wa.me/6282298015357"
                >
                  +62 822-9801-5357
                </a>
              </button>
              <h2 className="font-semibold text-white mt-4">Sosial Media Izy Clean</h2>
              <div className="flex flex-row gap-2">
                <a
                  href="https://www.instagram.com/izycleansurabaya"
                  className="text-lg mt-2 py-3 px-3 rounded-full border border-zinc-300 bg-gradient-to-br from-white hover:from-purple-400 via-white hover:via-orange-200 to-white hover:to-white text-black flex items-center justify-center gap-2 md:gap-4"
                  type="button"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 2499.899999999999 2500"
                  >
                    <defs>
                      <radialGradient
                        id="a"
                        cx="332.14"
                        cy="2511.81"
                        r="3263.54"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset=".09" stopColor="#fa8f21" />
                        <stop offset=".78" stopColor="#d82d7e" />
                      </radialGradient>
                      <radialGradient
                        id="b"
                        cx="1516.14"
                        cy="2623.81"
                        r="2572.12"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop
                          offset=".64"
                          stopColor="#8c3aaa"
                          stopOpacity="0"
                        />
                        <stop offset="1" stopColor="#8c3aaa" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M833.4 1250c0-230.11 186.49-416.7 416.6-416.7s416.7 186.59 416.7 416.7-186.59 416.7-416.7 416.7-416.6-186.59-416.6-416.7m-225.26 0c0 354.5 287.36 641.86 641.86 641.86s641.86-287.36 641.86-641.86S1604.5 608.14 1250 608.14 608.14 895.5 608.14 1250m1159.13-667.31a150 150 0 1 0 150.06-149.94h-.06a150.07 150.07 0 0 0-150 149.94M745 2267.47c-121.87-5.55-188.11-25.85-232.13-43-58.36-22.72-100-49.78-143.78-93.5s-70.88-85.32-93.5-143.68c-17.16-44-37.46-110.26-43-232.13-6.06-131.76-7.27-171.34-7.27-505.15s1.31-373.28 7.27-505.15c5.55-121.87 26-188 43-232.13 22.72-58.36 49.78-100 93.5-143.78s85.32-70.88 143.78-93.5c44-17.16 110.26-37.46 232.13-43 131.76-6.06 171.34-7.27 505-7.27s373.28 1.31 505.15 7.27c121.87 5.55 188 26 232.13 43 58.36 22.62 100 49.78 143.78 93.5s70.78 85.42 93.5 143.78c17.16 44 37.46 110.26 43 232.13 6.06 131.87 7.27 171.34 7.27 505.15s-1.21 373.28-7.27 505.15c-5.55 121.87-25.95 188.11-43 232.13-22.72 58.36-49.78 100-93.5 143.68s-85.42 70.78-143.78 93.5c-44 17.16-110.26 37.46-232.13 43-131.76 6.06-171.34 7.27-505.15 7.27s-373.28-1.21-505-7.27M734.65 7.57c-133.07 6.06-224 27.16-303.41 58.06C349 97.54 279.38 140.35 209.81 209.81S97.54 349 65.63 431.24c-30.9 79.46-52 170.34-58.06 303.41C1.41 867.93 0 910.54 0 1250s1.41 382.07 7.57 515.35c6.06 133.08 27.16 223.95 58.06 303.41 31.91 82.19 74.62 152 144.18 221.43S349 2402.37 431.24 2434.37c79.56 30.9 170.34 52 303.41 58.06C868 2498.49 910.54 2500 1250 2500s382.07-1.41 515.35-7.57c133.08-6.06 223.95-27.16 303.41-58.06 82.19-32 151.86-74.72 221.43-144.18s112.18-139.24 144.18-221.43c30.9-79.46 52.1-170.34 58.06-303.41 6.06-133.38 7.47-175.89 7.47-515.35s-1.41-382.07-7.47-515.35c-6.06-133.08-27.16-224-58.06-303.41-32-82.19-74.72-151.86-144.18-221.43S2150.95 97.54 2068.86 65.63c-79.56-30.9-170.44-52.1-303.41-58.06C1632.17 1.51 1589.56 0 1250.1 0S868 1.41 734.65 7.57"
                      fill="url(#a)"
                    />
                    <path
                      d="M833.4 1250c0-230.11 186.49-416.7 416.6-416.7s416.7 186.59 416.7 416.7-186.59 416.7-416.7 416.7-416.6-186.59-416.6-416.7m-225.26 0c0 354.5 287.36 641.86 641.86 641.86s641.86-287.36 641.86-641.86S1604.5 608.14 1250 608.14 608.14 895.5 608.14 1250m1159.13-667.31a150 150 0 1 0 150.06-149.94h-.06a150.07 150.07 0 0 0-150 149.94M745 2267.47c-121.87-5.55-188.11-25.85-232.13-43-58.36-22.72-100-49.78-143.78-93.5s-70.88-85.32-93.5-143.68c-17.16-44-37.46-110.26-43-232.13-6.06-131.76-7.27-171.34-7.27-505.15s1.31-373.28 7.27-505.15c5.55-121.87 26-188 43-232.13 22.72-58.36 49.78-100 93.5-143.78s85.32-70.88 143.78-93.5c44-17.16 110.26-37.46 232.13-43 131.76-6.06 171.34-7.27 505-7.27s373.28 1.31 505.15 7.27c121.87 5.55 188 26 232.13 43 58.36 22.62 100 49.78 143.78 93.5s70.78 85.42 93.5 143.78c17.16 44 37.46 110.26 43 232.13 6.06 131.87 7.27 171.34 7.27 505.15s-1.21 373.28-7.27 505.15c-5.55 121.87-25.95 188.11-43 232.13-22.72 58.36-49.78 100-93.5 143.68s-85.42 70.78-143.78 93.5c-44 17.16-110.26 37.46-232.13 43-131.76 6.06-171.34 7.27-505.15 7.27s-373.28-1.21-505-7.27M734.65 7.57c-133.07 6.06-224 27.16-303.41 58.06C349 97.54 279.38 140.35 209.81 209.81S97.54 349 65.63 431.24c-30.9 79.46-52 170.34-58.06 303.41C1.41 867.93 0 910.54 0 1250s1.41 382.07 7.57 515.35c6.06 133.08 27.16 223.95 58.06 303.41 31.91 82.19 74.62 152 144.18 221.43S349 2402.37 431.24 2434.37c79.56 30.9 170.34 52 303.41 58.06C868 2498.49 910.54 2500 1250 2500s382.07-1.41 515.35-7.57c133.08-6.06 223.95-27.16 303.41-58.06 82.19-32 151.86-74.72 221.43-144.18s112.18-139.24 144.18-221.43c30.9-79.46 52.1-170.34 58.06-303.41 6.06-133.38 7.47-175.89 7.47-515.35s-1.41-382.07-7.47-515.35c-6.06-133.08-27.16-224-58.06-303.41-32-82.19-74.72-151.86-144.18-221.43S2150.95 97.54 2068.86 65.63c-79.56-30.9-170.44-52.1-303.41-58.06C1632.17 1.51 1589.56 0 1250.1 0S868 1.41 734.65 7.57"
                      fill="url(#b)"
                    />
                  </svg>
                  <span className="hidden sm:hidden">@izycleansurabaya</span>
                </a>
                <a
                  href="https://tiktok.com/@izycleansurabaya"
                  className="text-lg mt-2 py-3 px-3 rounded-full border border-zinc-300 bg-gradient-to-br from-white hover:from-cyan-400 via-white hover:via-white to-white hover:to-purple-300 text-black flex items-center justify-center gap-2 md:gap-4"
                  type="button"
                >
                  <svg
                    height="20"
                    viewBox="-58.35000000000002 -186.70564362582354 2548.289756960746 2538.849821747569"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g fill="#25f4ee">
                      <path d="M779.38 890.55v-88.12a650.81 650.81 0 0 0-92.45-7.94c-299.8-.64-565.22 193.64-655.25 479.6S47.92 1871.34 294 2042.56a684.7 684.7 0 0 1 485.36-1152z" />
                      <path d="M796 1888.72c167.62-.23 305.4-132.28 312.74-299.74V94.62h273A512.17 512.17 0 0 1 1373.8 0h-373.41v1492.92c-6.21 168.31-144.32 301.63-312.74 301.9a317.76 317.76 0 0 1-144.45-36.11A313.48 313.48 0 0 0 796 1888.72zM1891.66 601.64v-83.06a509.85 509.85 0 0 1-282.4-85.22 517.79 517.79 0 0 0 282.4 168.28z" />
                    </g>
                    <path
                      d="M1609.26 433.36a514.19 514.19 0 0 1-127.84-339.47h-99.68a517.16 517.16 0 0 0 227.52 339.47zM686.93 1167.9a313.46 313.46 0 0 0-144.46 590.81A312.75 312.75 0 0 1 796 1262.51a329.69 329.69 0 0 1 92.44 14.49V897.05a654.77 654.77 0 0 0-92.44-7.22h-16.62v288.9a321.13 321.13 0 0 0-92.45-10.83z"
                      fill="#fe2c55"
                    />
                    <path
                      d="M1891.66 601.64v288.91a886.23 886.23 0 0 1-517.86-168.29v759.1c-.8 378.78-308.09 685.43-686.87 685.43A679.65 679.65 0 0 1 294 2042.56 685.43 685.43 0 0 0 1481.42 1576V819.05A887.71 887.71 0 0 0 2000 985.17v-372a529.59 529.59 0 0 1-108.34-11.53z"
                      fill="#fe2c55"
                    />
                    <path d="M1373.8 1481.36v-759.1a886.11 886.11 0 0 0 518.58 166.12v-288.9a517.87 517.87 0 0 1-283.12-166.12 517.16 517.16 0 0 1-227.52-339.47h-273V1589a313.46 313.46 0 0 1-567 171.17 313.46 313.46 0 0 1 144.46-590.83 321.35 321.35 0 0 1 92.45 14.45V894.88A684.71 684.71 0 0 0 293.29 2050.5a679.65 679.65 0 0 0 393.64 116.29c378.78 0 686.07-306.65 686.87-685.43z" />
                  </svg>
                  <span className="hidden sm:hidden">@izycleansurabaya</span>
                </a>
                <a
                  href="https://www.youtube.com/@izycleansurabaya"
                  className="text-lg mt-2 py-3 px-3 rounded-full border border-zinc-300 bg-gradient-to-br from-white hover:from-red-300 via-white hover:via-white to-white hover:to-white text-black flex items-center justify-center gap-2 md:gap-4"
                  type="button"
                >
                  <svg
                    height="20"
                    viewBox="5.24 13.434 54.049 37.945"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="m41.272 31.81c-4.942-2.641-9.674-5.069-14.511-7.604v15.165c5.09-2.767 10.455-5.301 14.532-7.561z"
                      fill="#fff"
                    />
                    <path
                      d="m41.272 31.81c-4.942-2.641-14.511-7.604-14.511-7.604l12.758 8.575c.001 0-2.324 1.289 1.753-.971z"
                      fill="#e8e0e0"
                    />
                    <path
                      d="m27.691 51.242c-10.265-.189-13.771-.359-15.926-.803-1.458-.295-2.725-.95-3.654-1.9-.718-.719-1.289-1.816-1.732-3.338-.38-1.268-.528-2.323-.739-4.9-.323-5.816-.4-10.571 0-15.884.33-2.934.49-6.417 2.682-8.449 1.035-.951 2.239-1.563 3.591-1.816 2.112-.401 11.11-.718 20.425-.718 9.294 0 18.312.317 20.426.718 1.689.317 3.273 1.267 4.203 2.492 2 3.146 2.035 7.058 2.238 10.118.084 1.458.084 9.737 0 11.195-.316 4.836-.57 6.547-1.288 8.321-.444 1.12-.823 1.711-1.479 2.366a7.085 7.085 0 0 1 -3.76 1.922c-8.883.668-16.426.813-24.987.676zm13.603-19.432c-4.942-2.641-9.674-5.09-14.511-7.625v15.166c5.09-2.767 10.456-5.302 14.532-7.562z"
                      fill="#cd201f"
                    />
                  </svg>
                  <span className="hidden sm:hidden">@izycleansurabaya</span>
                </a>
              </div>
            </div>
            <div className="flex flex-col font-urbanist -mt-2 items-center">
              <div className="p-2 border-2 border-white shadow-md shadow-black rounded-3xl w-full md:w-fit mt-4">
                <iframe
                  className="rounded-2xl md:aspect-square w-full md:w-72 h-32 md:h-56 2xl:h-80 2xl:w-80"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.38172294004858!2d112.73052198460823!3d-7.228570390998998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7f90004b9cc85%3A0x4197ed3856559bb3!2sPrima%20Jaya%20Sembada!5e0!3m2!1sid!2sid&z=15"
                  width="250"
                  height="250"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
        <h3 className="text-zinc-400 font-urbanist px-16 text-sm py-6 bg-black font-light text-right">
          &copy; Copyright 2025 <span className="font-bold">Izy Clean</span>. All Rights Reserved.
        </h3>
      </footer>
    </>
  );
}

export default Dashboard;
