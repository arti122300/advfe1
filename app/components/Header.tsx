import { ProfileDropdown } from "./ProfileDropDown";

function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-left">
          <div className="flex ">
            <img className="movie" src="/logo.png" alt="logo" />
            <img className="chill" src="/CHILL.png" alt="Chill" />
          </div>
          <a href="#">Series</a>
          <a href="#">Film</a>
          <a href="#">Daftar Saya</a>
        </div>
      </nav>
      <div className="nav-right">
        <ProfileDropdown />
      </div>
    </header>
  );
}

export default Header;
