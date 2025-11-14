import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Context } from '../context/context';
import menu from '../json/translate.json';

function Footer() {

    const { cmsContact, getcontactData, language } = Context();

    useEffect(() => {
        getcontactData();
    }, [language]);


    return (
        <div>
            <footer>
                <div className=" container ">
                    <div className="row ">
                        <div className="col-md-3 ">
                            <div className="logo-ftr ">
                                {
                                    !cmsContact?.contact_info === null || !cmsContact?.contact_info.logo ?
                                        <Link to="/"><img src="images/logo.png" alt="img" /></Link>
                                        : <Link to="/"><img src={cmsContact?.contact_info.logo} alt="img" /></Link>
                                }
                                <p>{cmsContact?.contact_info.short_description}</p>
                            </div>
                        </div>
                        <div className="col-md-3 ">
                            <div className="ftr-links ">
                                <h3>{menu.menu.ft_1[language]}</h3>
                                <ul className="link-ul">
                                    <li><Link to="/services#what_we_offer">{menu.menu.what_we_offer[language]}</Link></li>
                                    <li><Link to="/services#eco_system_pie">{menu.menu.eco_system_pie[language]}</Link></li>
                                    <li><Link to="/services#decarbonization_raodmap">{menu.menu.decarbonization_roadmap[language]}</Link></li>
                                    <li><Link to="/services#time_line">{menu.menu.time_line[language]}</Link></li>
                                    <li><Link to="/services#airport_centers">{menu.menu.airport_centers[language]}</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-3 ">
                            <div className="ftr-links ">
                                <h3>{menu.menu.ft_2[language]}</h3>
                                <ul className="link-ul ">
                                    {/* <li><Link to="">NTSC Web App</Link></li>
                                    <li><Link to="">NTSC Android App</Link></li>
                                    <li><Link to="">NTSC IOS App</Link></li> */}
                                    <li><Link to="/gallery">{menu.menu.gallery[language]}</Link></li>
                                    <li><Link to="/contact">{menu.menu.contact[language]}</Link></li>
                                    <li><Link to="/partners">{menu.menu.partners[language]}</Link></li>
                                    <li><Link to="/commercial-vehicle">{menu.menu.commercial_vehicle[language]}</Link></li>
                                    <li><Link to="/privacy-policy">{menu.menu.privacy_policy[language]}</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-3 ">
                            <div className="ftr-contact ">
                                <h3>{menu.menu.ft_3[language]}</h3>
                                <ul>
                                    <li>
                                        <Link to="">
                                            <i className="far fa-address-book " />
                                            <div>
                                                <h5>{menu.contact_info.address[language]}</h5>
                                                <p>{cmsContact?.contact_info.address}</p>
                                            </div>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to={`tel:${cmsContact?.contact_info.contact}`}>
                                            <i className="far fa-phone-alt " />
                                            <div>
                                                <h5>{menu.contact_info.call_us[language]}</h5>
                                                <p>{cmsContact?.contact_info.contact}</p>
                                            </div>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to={`mailto:${cmsContact?.contact_info.primary_email}`}>
                                            <i className="far fa-envelope " />
                                            <div>
                                                <h5>{menu.contact_info.email[language]}</h5>
                                                <p>{cmsContact?.contact_info.primary_email}</p>
                                            </div>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bottom-ftr ">
                    <p>{cmsContact?.contact_info.copy_right}</p>
                </div>
            </footer>
        </div>
    )
}

export default Footer
