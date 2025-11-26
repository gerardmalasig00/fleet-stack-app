import AppMenu from "./app-menu";
import Logo from "./logo";

const Appbar = () => {
  return (
    <nav className="p-2 py-4 flex items-center justify-between gap-2 shadow-md md:shadow-none md:px-6">
      <Logo />
      <AppMenu />
    </nav>
  );
};

export default Appbar;
