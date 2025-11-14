import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Context } from '../context/context';
import Loader from './Loader';
import menu from '../json/translate.json';

function Header() {

    const { cmsContact, getcontactData, ChangeLan, loading, language } = Context();

    useEffect(() => {
        getcontactData();
    }, []);

    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    return (
        <div>
            <div className="sidebar-container">
                <button className="sidebar-toggle" onClick={toggleSidebar}>
                    {isOpen ? <i className="fa-solid fa-xmark"></i> : <i className="fa-solid fa-bars"></i>}
                </button>
                <div className={`mobsidebar ${isOpen ? 'open' : ''}`}>
                    <ul id="menu" className="d-flex">
                        <li><Link to="/">{menu.menu.home[language]}</Link></li>
                        <li><Link to="/about">{menu.menu.about[language]}</Link></li>
                        <li><Link to="/services">{menu.menu.services[language]} </Link></li>
                        <li><Link to="/partners">{menu.menu.partners[language]}</Link></li>
                        <li><Link to="/commercial-vehicle">{menu.menu.commercial_vehicle[language]}</Link></li>
                        <li><Link to="/gallery">{menu.menu.gallery[language]}</Link></li>
                        <li><Link to="/contact">{menu.menu.contact[language]}</Link></li>
                        <li>
                            <Link to="https://www.hydromin.sa/" target="_blank" className="btn1">
                                {menu.btn.visit_hydromin[language]} <span className="design-line" />
                            </Link>
                        </li>
                    </ul>
                </div>
                {isOpen && <div className="moboverlay" onClick={toggleSidebar}></div>}
                <div className="btn-container mob_view">
                    <label className="switch btn-color-mode-switch">
                        <input
                            defaultValue={1}
                            id="color_mode"
                            name="color_mode"
                            type="checkbox"
                            onChange={ChangeLan}
                        />
                        <label
                            className="btn-color-mode-switch-inner"
                            data-off="EN"
                            data-on="AR"
                            htmlFor="color_mode"
                        />
                    </label>
                    {loading && <Loader />}
                </div>
            </div>
            <header>
                <div className="menu_sec">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-md-3 col-sm-6 col-6">
                                <div className="logo">
                                    {
                                        cmsContact?.contact_info === null || !cmsContact?.contact_info.logo ?
                                            <Link to="/"><img src="images/logo.png" alt="img" /></Link>
                                            : <Link to="/"><img src={cmsContact?.contact_info.logo} alt="img" /></Link>
                                    }

                                </div>
                            </div>
                            <div className="col-md-9 d-none d-md-block toggle_swtch">
                                <ul id="menu" className="d-flex">
                                    <li><Link to="/">{menu.menu.home[language]}</Link></li>
                                    <li><Link to="/about">{menu.menu.about[language]}</Link></li>
                                    <li><Link to="/services">{menu.menu.services[language]} </Link></li>
                                    <li><Link to="/partners">{menu.menu.partners[language]}</Link></li>
                                    <li><Link to="/commercial-vehicle">{menu.menu.commercial_vehicle[language]}</Link></li>
                                    <li><Link to="/gallery">{menu.menu.gallery[language]}</Link></li>
                                    <li><Link to="/contact">{menu.menu.contact[language]}</Link></li>
                                    <li><Link to="https://www.hydromin.sa/" target="_blank" className="btn1">{menu.btn.visit_hydromin[language]} <span className="design-line" /></Link></li>
                                </ul>
                                <div className="btn-container">
                                    <label className="switch btn-color-mode-switch">
                                        <input defaultValue={1} id="color_mode" name="color_mode" type="checkbox" onChange={ChangeLan} />
                                        <label className="btn-color-mode-switch-inner" data-off="EN" data-on="AR" htmlFor="color_mode" />
                                    </label>
                                    {loading && <Loader />}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Header
