import {NavLink, Link} from "react-router-dom";
import LanguageSwitcher from "../../LanguageSwitcher/index.jsx";
import {useTranslation} from "react-i18next";
import "./navbar.scss"
import UserAvatar from "./UserAvatar.jsx";
import {useSelector} from "react-redux";
import logo from "../../../public/logo.png"



function Navbar() {
    const {t} = useTranslation();
    const {value} = useSelector((state) => state?.User);

    const menuItems = [
        {
            key: "Menu",
            label: t("Header.menu1"),
            nav: "/1"
        },
        {
            key: "List",
            label: t("Header.menu2"),
            nav: "/2"
        },
    ];
    return (
        <div className={`NavbarComponent p-3  bg-bluee mt-0 mb-0`}>
            <div className={`container flex flex-wrap justify-between items-center mx-auto px-5`}>
                <div className="flex items-center gap-3">
                    <NavLink to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                        <img src={logo} className="h-14" alt=" Logo"/>
                        <span className={`self-center font-semibold whitespace-nowrap text-white`}>Market Name</span>
                    </NavLink>
                    {menuItems.map(item => (
                        <NavLink key={item.key} to={`${item.nav}`}>
                            <span className='mx-2 text-white'>{item.label}</span>
                        </NavLink>
                    ))}
                </div>

                <div className="flex items-center space-x-6 rtl:space-x-reverse">
                    {
                        value?.role ?
                            <UserAvatar/> :
                            <Link className="text-white" to="/login">Kirish</Link>
                    }
                    <LanguageSwitcher/>
                </div>
            </div>
        </div>
    );
}

export default Navbar;