import Link from "next/link";

const Nav = () => {
  return (
    <nav className="py-4 px-10 text-center text-[14px]">
      <ul className="flex justify-between">
        <div className="flex gap-3">
          <li>
            <Link href="/">SKINSTRIC</Link>
          </li>
          <li>[ INTRO ]</li>
        </div>
        <li className="bg-black py-3 px-4 text-white text-[10px]">ENTER CODE</li>
      </ul>
    </nav>
  );
};
export default Nav;