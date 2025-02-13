import { useNavigate } from "react-router-dom";
import { IoIosArrowRoundBack } from "react-icons/io";

export default function BackButton() {
  const navigate = useNavigate();
  return (
    <button
      className="p-1 rounded-full aspect-square bg-transparent bg-white md:bg-transparent hover:bg-white hover:text-black text-4xl 2xl:text-5xl fixed top-4 left-4 z-50 cursor-pointer border md:border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] hover:border-black"
      onClick={() => navigate(-1)}
    >
      <IoIosArrowRoundBack />
    </button>
  );
}
