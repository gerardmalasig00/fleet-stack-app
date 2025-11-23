import AppMenu from "./app-menu";
import AppSearchInput from "./app-search-input";
import Logo from "./logo";

const Appbar = () => {
  return (
    <nav className="p-2 md:px-10 py-4 flex items-center justify-between">
      <Logo />
      <AppMenu />
    </nav>
  );
};

export default Appbar;
