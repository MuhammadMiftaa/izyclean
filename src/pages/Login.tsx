import { LuOctagonAlert } from "react-icons/lu";

export default function Login() {
  return (
    <div className="w-11/12 md:w-5/12 py-20 md:py-16 mt-10 mx-auto font-urbanist border border-gray-300 rounded-md shadow-md">
      <div className="flex flex-col items-center gap-3">
        <LuOctagonAlert className="text-3xl" />
        <h1 className="text-2xl text-center">
          <b>Akses terbatas,</b> <br /> Silakan Login Terlebih Dahulu.
        </h1>
      </div>
      <form className="mx-10" action="">
        <div className="mt-10">
          <label htmlFor="email" className="block text-lg">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full px-3 py-2 border border-gray-300 rounded mt-1"
          />
        </div>
        <div className="mt-5">
          <label htmlFor="password" className="block text-lg">
            Password
          </label>
          <input
            type="password"
            id="password"
            className="w-full px-3 py-2 border border-gray-300 rounded mt-1"
          />
        </div>
        <button className="w-full bg-secondary text-white rounded text-lg py-2 mt-5 border-black shadow-[3px_3px_0px_rgb(0,0,0)] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] focus:ring-0 focus:ring-secondary focus:border-black focus:outline-none">
          Login
        </button>
      </form>
    </div>
  );
}
