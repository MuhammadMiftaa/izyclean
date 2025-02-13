import { ServiceType } from "../helper/ServiceType";
// import { Datepicker } from "flowbite-react";
import { useEffect, useState } from "react";
import { GoCheckCircle } from "react-icons/go";
// import { IoIosMenu, IoMdClose } from "react-icons/io";
import { IoInformationCircle } from "react-icons/io5";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { services } from "../helper/Variable";
// import { FaArrowLeft } from "react-icons/fa";
import { IoIosArrowRoundBack } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";

export default function ServiceDetail() {
  const navigate = useNavigate();
  const { serviceSlug } = useParams();
  //   const [isMenuOpen, setIsMenuOpen] = useState(false);
  //   const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [service] = useState<ServiceType | undefined>(() => {
    return services.find(
      (service) => service.name.toLowerCase().replace(/ /g, "-") === serviceSlug
    );
  });
  //   const [formData, setFormData] = useState({
  //     service_id: service?.id ?? 0,
  //     name: "",
  //     phone: "",
  //     date: "",
  //     city: "",
  //     address: "",
  //   });

  //   const handleChange = (
  //     e: React.ChangeEvent<
  //       HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  //     >
  //   ) => {
  //     setFormData({ ...formData, [e.target.name]: e.target.value });
  //   };

  //   // Handle perubahan tanggal khusus untuk Datepicker
  //   const handleDateChange = (date: Date | null) => {
  //     if (date) {
  //       const formattedDate = date.toLocaleDateString("en-GB", {
  //         day: "2-digit",
  //         month: "long",
  //         year: "numeric",
  //       });
  //       setFormData({ ...formData, date: formattedDate });
  //     }
  //   };

  //   const handleSubmit = async (e: FormEvent) => {
  //     e.preventDefault();
  //     setLoading(true);
  //     setMessage("");

  //     try {
  //       if (formData.date === "") {
  //         setMessage("Tanggal kunjungan tidak boleh hari ini.");
  //         return;
  //       }
  //       const response = await fetch("http://127.0.0.1:8000/api/create-order", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         credentials: "include",
  //         body: JSON.stringify(formData),
  //       });

  //       const result = await response.json();
  //       if (response.ok) {
  //         setMessage("Pesanan berhasil dibuat!");
  //         navigate("/");
  //       } else {
  //         setMessage(
  //           result.message || "Terjadi kesalahan saat mengirim pesanan."
  //         );
  //       }
  //     } catch (error) {
  //       setMessage("Gagal menghubungi server. | " + error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  useEffect(() => {
    if (message) {
      const timeout = setTimeout(() => {
        setMessage("");
      }, 1500);

      return () => clearTimeout(timeout);
    }
  }, [message]);

  return service ? (
    <>
      <div
        className="w-full flex flex-col md:flex-row justify-center px-4 md:px-10 py-4 md:py-8 relative after:content-[''] after:absolute after:inset-0 after:bg-white-transparent gap-8"
        style={{
          backgroundImage: `url(${service.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Service Detail */}
        <div className="basis-4/6 p-6 2xl:p-8 font-urbanist relative border border-black shadow-[0px_0px_5px_rgba(0,0,0,0.3)] shadow-black rounded-xl bg-white/30 backdrop-blur-3xl z-10">
          <div className="h-56 md:h-[28rem] 2xl:h-[38rem] shadow-lg rounded-xl border border-zinc-700 shadow-black overflow-hidden">
            <img
              className="object-cover h-full"
              src={service.image}
              alt={service.name}
            />
          </div>
          <div className=" border border-zinc-700 shadow-md shadow-black mt-5 2xl:mt-7 px-4 2xl:px-6 py-2 2xl:py-4 text-black bg-gradient-to-br from-green-100 via-white to-green-100 rounded-lg">
            <h1 className="text-2xl 2xl:text-4xl mb-1 font-bold text-black">
              {service.name}
            </h1>
            <h2 className="text-lg 2xl:text-2xl">{service.description}</h2>
          </div>
          {/* <div className="h-0.5 w-16 mb-2 bg-black" /> */}
          <p className="text-lg 2xl:text-2xl border border-zinc-700 shadow-md shadow-black mt-5 2xl:mt-7 px-4 2xl:px-6 py-2 2xl:py-4 text-black bg-gradient-to-br from-green-100 via-white to-green-100 rounded-lg">
            {service.detail}
          </p>
          <div className="border border-zinc-700 shadow-md shadow-black mt-5 2xl:mt-7 px-4 2xl:px-6 py-2 2xl:py-4 text-black bg-gradient-to-br from-green-100 via-white to-green-100 rounded-lg">
            <h3 className="text-lg 2xl:text-2xl font-bold">Job Description:</h3>
            <ul className="">
              {service.tasks.map((job) => (
                <li key={job.name}>
                  <h4 className="text-lg 2xl:text-2xl font-semibold flex gap-2 items-center">
                    <span>
                      <GoCheckCircle />
                    </span>
                    {job.name}
                  </h4>
                  {job.details && (
                    <ul className="ml-8 text-base 2xl:text-xl">
                      {job.details.map((desc) => (
                        <li key={desc}>– {desc}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Order Service Form */}
        {/* <div className="py-4 px-6 basis-2/6 static md:sticky top-8 h-fit md:h-[35rem] bg-gradient-to-br from-green-100 via-white to-green-100 z-10 rounded-2xl border border-black shadow-lg shadow-black font-urbanist">
          <h1 className="text-2xl font-bold text-black text-center w-full">
            Pesan Layanan Izy Clean
          </h1>
          <form
            onSubmit={handleSubmit}
            className="mt-4 flex flex-col gap-3 h-full relative pb-16 md:pb-0"
            action=""
          >
            <div>
              <label htmlFor="nama">
                Nama Lengkap<span className="text-red-400">*</span>
              </label>
              <input
                required
                type="text"
                name="name"
                id="nama"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-zinc-700 shadow-sm shadow-black rounded-lg px-4 py-2"
              />
            </div>
            <div>
              <label htmlFor="notelp">
                No. Telepon<span className="text-red-400">*</span>
              </label>
              <input
                required
                type="tel"
                name="phone"
                id="notelp"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-zinc-700 shadow-sm shadow-black rounded-lg px-4 py-2"
              />
            </div>
            <div>
              <label htmlFor="tanggal">
                Tanggal Kunjungan<span className="text-red-400">*</span>
              </label>
              <Datepicker
                required
                name="date"
                onChange={handleDateChange}
                className="w-full border border-zinc-700 shadow-sm shadow-black rounded-lg"
                minDate={new Date(Date.now() + 86400000)}
              />
            </div>
            <div>
              <label htmlFor="kota">
                Kota<span className="text-red-400">*</span>
              </label>
              <select
                required
                value={formData.city}
                onChange={handleChange}
                name="city"
                id="kota"
                className="w-full border border-zinc-700 shadow-sm shadow-black rounded-lg px-4 py-2"
              >
                <option value="">Cek Ketersediaan Kota</option>
                <option value="Surabaya">Surabaya</option>
                <option value="Sidoarjo">Sidoarjo</option>
                <option value="Gresik">Gresik</option>
              </select>
            </div>
            {formData.city ? (
              <div>
                <label htmlFor="alamat">
                  Alamat Lengkap<span className="text-red-400">*</span>
                </label>
                <textarea
                  required
                  value={formData.address}
                  onChange={handleChange}
                  name="address"
                  id="alamat"
                  className="w-full border border-zinc-700 shadow-sm shadow-black rounded-lg px-4 py-2"
                ></textarea>
              </div>
            ) : (
              <div>
                <p className="text-center">
                  Maaf, layanan kami belum tersedia di kota Anda.
                </p>
              </div>
            )}
            <button
              disabled={loading}
              type="submit"
              className="absolute bottom-0 md:bottom-14 w-full border border-black shadow-sm shadow-black bg-gradient-to-br from-green-800 via-black to-green-800 text-white hover:text-green-400 duration-300 font-bold py-2 rounded-lg"
            >
              {loading ? "Loading..." : "Pesan Sekarang"}
            </button>
          </form>
        </div> */}
      </div>

      {/* Back Button */}
      <button
        className="p-1 rounded-full md:text-zinc-400 aspect-square bg-transparent duration-300 bg-white md:bg-transparent hover:bg-white hover:text-black text-4xl 2xl:text-5xl fixed top-4 left-4 z-50 cursor-pointer border md:border-2 md:border-zinc-400 hover:border-black"
        onClick={() => navigate(-1)}
      >
        <IoIosArrowRoundBack />
      </button>

      {/* Whatsapp Button */}
      <a
        href="https://wa.me/6282298015357"
        className="text-5xl 2xl:text-6xl fixed bottom-7 right-7 z-50 cursor-pointer bg-[#25d366] rounded-full p-3 2xl:p-4 text-white hover:text-black duration-300"
      >
        <FaWhatsapp />
      </a>

      {/* Message */}
      <div
        className={`fixed z-50 top-20 left-1/2 -translate-x-1/2 bg-white p-0.5 rounded-xl ${
          message ? "top-20 opacity-100" : "top-10 opacity-0"
        } transition-all duration-100`}
      >
        <div className="bg-gradient-to-br from-secondary via-green-500 to-secondary text-base md:text-xl py-3 px-6 font-urbanist text-custom-gray rounded-xl flex gap-3 items-center">
          <div className="text-emerald text-xl">
            <IoInformationCircle />
          </div>
          <h1 className="text-white font-bold text-nowrap">{message}</h1>
        </div>
      </div>
    </>
  ) : (
    <p>Loading...</p>
  );
}
