import React, { useEffect, useRef } from "react";
import { Fancybox } from "@fancyapps/ui";
import { useLocation } from "react-router-dom";
import { Context } from "../context/context";
import Loader from "../components/Loader";

function Services() {

    const { cmsServ, renderHTML, getServData, language } = Context();

    useEffect(() => {
        getServData();
    }, [language]);

    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const element = document.querySelector(location.hash);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }
    }, [location]);

    useEffect(() => {
        Fancybox.bind("[data-fancybox]", {});
        return () => {
            Fancybox.destroy();
        };
    }, []);

    const leadWrapRefs = useRef([]);

    const handleClick = (index) => {
        leadWrapRefs.current.forEach((ref) => {
            if (ref) ref.classList.remove("actv");
        });
        if (leadWrapRefs.current[index]) {
            leadWrapRefs.current[index].classList.add("actv");
        }
        if (leadWrapRefs.current[1]) {
            leadWrapRefs.current[1].classList.add("actv2");
        }
    };

    if (cmsServ === null) {
        return <Loader />
    }

    return (
        <div>
            <section className="inn-banner ser-ban" style={{ backgroundImage: `url(${cmsServ.service_banner.image_2})` }}>
                <div className="container">
                    <div className="row">
                        <div className="col-xs-12 col-sm-6 col-md-6 align-self-center">
                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                <h1>{cmsServ.service_banner.title}</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="tab_sec" id="what_we_offer">
                <div className="container">
                    {renderHTML(cmsServ.service_content[17].description)}
                    <div className="row">
                        <div className="col-md-5 p-0">
                            <ul className="nav nav-tabs">
                                {cmsServ.service_first.map((item, key) => {
                                    return (
                                        <li className="nav-item" key={key}>
                                            <a href={`#home${key}`} className={`nav-link ${key === 0 ? "active" : ""}`} data-bs-toggle="tab">
                                                <span>
                                                    <img src={`${item.image}`} alt="" />
                                                </span>
                                                <h6>{item.name}</h6>
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                        <div className="col-md-7 p-0">
                            <div className="tab-content">
                                {cmsServ.service_first.map((item, key) => {
                                    return (
                                        <div className={`tab-pane fade ${key === 0 ? "show active" : ""}`} id={`home${key}`} key={key} >
                                            <div className="tab-text">
                                                {renderHTML(item.description)}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="eco-sys" is="eco_system_pie">
                <div className="container">
                    <div className="top-heading">
                        {/* <h2 className="bog-title">Watch Our <br />
                            <span className="green">Eco System Video</span>
                        </h2> */}
                        {renderHTML(cmsServ.service_content[0].title)}
                    </div>
                    <div className="eco-system">
                        <div className="screen1">
                            <img src="images/tv.webp" alt className="screen1" />
                            <video muted="muted" controls autoPlay="autoplay" loop="loop">
                                <source src={`${cmsServ.service_content[0].video}`} type="video/mp4" />
                            </video>
                        </div>
                    </div>
                </div>
            </section>
            <section className="pie-chart wow">
                <div className="container">
                    <div className="top-heading">
                        <h2 className="bog-title">
                            <span className="green">Eco System Pie</span>
                        </h2>
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="diagram wow" style={{ '--items': 5, }}>
                                <div className="item" style={{ '--idx': 0, '--perc': 0.8, '--clr': '#00b48182', }}>
                                    <label>
                                        <img src={`${cmsServ.service_second[0].image}`} alt="" className="pie-img" />
                                        {cmsServ.service_second[0].name}
                                        <span className="dig-cnt">
                                            {cmsServ.service_second[0].description}
                                        </span>
                                    </label>
                                </div>
                                <div className="item" style={{ '--idx': 1, '--perc': .4, '--clr': '#00b481cf', }}>
                                    <label>
                                        <img src={`${cmsServ.service_second[3].image}`} alt className="pie-img" />
                                        {cmsServ.service_second[3].name}
                                        <span className="dig-cnt">
                                            {cmsServ.service_second[3].description}
                                        </span>
                                    </label>
                                </div>
                                <div className="item" style={{ '--idx': 2, '--perc': .6, '--clr': '#3c9670', }}>
                                    <label>
                                        <img src={`${cmsServ.service_second[4].image}`} alt className="pie-img" />
                                        {cmsServ.service_second[4].name}
                                        <span className="dig-cnt">
                                            {cmsServ.service_second[4].description}
                                        </span>
                                    </label>
                                </div>
                                <div className="item" style={{ '--idx': 3, '--perc': .8, '--clr': '#08d48b', }}>
                                    <label>
                                        <img src={`${cmsServ.service_second[2].image}`} alt className="pie-img" />
                                        {cmsServ.service_second[2].name}
                                        <span className="dig-cnt">
                                            {cmsServ.service_second[2].description}
                                        </span>
                                    </label>
                                </div>
                                <div className="item" style={{ '--idx': 4, '--perc': .6, '--clr': '#1a4639', }}>
                                    <label>
                                        <img src={`${cmsServ.service_second[1].image}`} alt className="pie-img" />
                                        {cmsServ.service_second[1].name}
                                        <span className="dig-cnt">
                                            {cmsServ.service_second[1].description}
                                        </span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
            <section className="eco-sys road-vid">
                <div className="container">
                    <div className="top-heading">
                        {renderHTML(cmsServ.service_content[1].title)}
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="eco-system">
                                <a href={`${cmsServ.service_content[1].video}`} data-fancybox="">
                                    <i className="fa-solid fa-play" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="roadmap-decarbon wow animated" id="decarbonization_raodmap">
                <div className="container">
                    <div className="top-heading">
                        {renderHTML(cmsServ.service_content[2].title)}
                        <p>{cmsServ.service_content[2].description}</p>
                    </div>
                </div>
                <div className="timeline ">
                    <div className="timeline-container">
                        <div className="timeline-point ">
                            <img src={`${cmsServ.service_content[3].image}`} alt />
                            <div className="popup">
                                <div className="popup-number">1</div>
                                <div className="popup-details">
                                    <div className="popup-title">{cmsServ.service_content[3].title}</div>
                                    {renderHTML(cmsServ.service_content[3].description)}
                                </div>
                            </div>
                        </div>
                        <div className="timeline-point">
                            <img src={`${cmsServ.service_content[4].image}`} alt />
                            <div className="popup">
                                <div className="popup-number">2</div>
                                <div className="popup-details">
                                    <div className="popup-title">{cmsServ.service_content[4].title}</div>
                                    {renderHTML(cmsServ.service_content[4].description)}
                                </div>
                            </div>
                        </div>
                        <div className="timeline-point">
                            <img src={`${cmsServ.service_content[5].image}`} alt />
                            <div className="popup">
                                <div className="popup-number">3</div>
                                <div className="popup-details">
                                    <div className="popup-title">{cmsServ.service_content[5].title}</div>
                                    {renderHTML(cmsServ.service_content[5].description)}
                                </div>
                            </div>
                        </div>
                        <div className="timeline-point">
                            <img src={`${cmsServ.service_content[6].image}`} alt />
                            <div className="popup">
                                <div className="popup-number">4</div>
                                <div className="popup-details">
                                    <div className="popup-title">{cmsServ.service_content[6].title}</div>
                                    {renderHTML(cmsServ.service_content[6].description)}
                                </div>
                            </div>
                        </div>
                        <div className="timeline-point">
                            <img src={`${cmsServ.service_content[7].image}`} alt />
                            <div className="popup">
                                <div className="popup-number">5</div>
                                <div className="popup-details">
                                    <div className="popup-title">{cmsServ.service_content[7].title}</div>
                                    {renderHTML(cmsServ.service_content[7].description)}
                                </div>
                            </div>
                        </div>
                        <div className="timeline-point">
                            <img src={`${cmsServ.service_content[8].image}`} alt />
                            <div className="popup pop-imp">
                                <div className="popup-details ">
                                    <div className="popup-title">{cmsServ.service_content[8].title}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="find-land-sec" id="time_line">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 col-md-12 centerCol">
                            <div className="sec-head">
                                <img src={`${cmsServ.service_content[9].image}`} alt />
                                {renderHTML(cmsServ.service_content[9].title)}
                                <p>{cmsServ.service_content[9].short_description}</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-3 col-md-6">
                            <div className="find-land-box">
                                <div className="find-land-imag">
                                    <img src={`${cmsServ.service_content[10].image}`} alt />
                                </div>
                                <div className="find-land-text">
                                    <h3>{cmsServ.service_content[10].title}</h3>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="find-land-box  center-box-land">
                                <div className="find-land-text">
                                    <h3>{cmsServ.service_content[11].title} </h3>
                                </div>
                                <div className="find-land-imag">
                                    <img src={`${cmsServ.service_content[11].image}`} alt />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="find-land-box">
                                <div className="find-land-imag">
                                    <img src={`${cmsServ.service_content[12].image}`} alt />
                                </div>
                                <div className="find-land-text">
                                    <h3>{cmsServ.service_content[12].title}</h3>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="find-land-box  center-box-land">
                                <div className="find-land-text">
                                    <h3>{cmsServ.service_content[13].title}</h3>
                                </div>
                                <div className="find-land-imag">
                                    <img src={`${cmsServ.service_content[13].image}`} alt />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="leading-box" id="airport_centers">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="top-heading">
                                <h2>
                                    {/* <span>NEOM</span> and <span>RIYADH</span> Airport Centers */}
                                    {cmsServ.service_content[14].title}
                                </h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="lead-main">
                                <div
                                    className="lead-wrap" ref={(el) => (leadWrapRefs.current[0] = el)}>
                                    <h3>
                                        {cmsServ.service_content[15].title} <br />
                                        <span className="green">
                                            {cmsServ.service_content[15].subtitle}
                                        </span>
                                    </h3>
                                    {renderHTML(cmsServ.service_content[15].description)}
                                    <a href="#" className="arr-down2" onClick={(e) => { e.preventDefault(); handleClick(0); }}>
                                        <i className="far fa-long-arrow-down" />
                                    </a>
                                </div>
                                <div className="lead-wrap lead-wrap2 actv" ref={(el) => (leadWrapRefs.current[1] = el)} >
                                    <h3>
                                        {cmsServ.service_content[16].title} <br />
                                        <span className="green">
                                            {cmsServ.service_content[16].subtitle}
                                        </span>
                                    </h3>
                                    {renderHTML(cmsServ.service_content[16].description)}
                                    <a href="#" className="arr-down2" onClick={(e) => {
                                        e.preventDefault(); handleClick(0);
                                    }}>
                                        <i className="far fa-long-arrow-down" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="saudia-map">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="map-content">
                                {renderHTML(cmsServ.service_content[18].description)}
                            </div>
                            <div id="image-map">
                                <div className="map">
                                    <img src="images/map21.png" alt="Our Locations" />
                                </div>
                                <div className="pscs-repair">
                                    <div className="loac-det">
                                        <img src="images/mark1.png" alt className="mark1" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/DnU4hB2uUdQXtTM27" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Jeddah</span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2098
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det2">
                                        <img src="images/mark1.png" alt className="mark1" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/c72d1S9dNiKDNt2b6" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Riyadh Flagship</span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2114
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det3">
                                        <img src="images/mark1.png" alt className="mark1" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/GRXu2e1LxGPLFw7C8" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Khamis Mushayat</span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2119
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det7">
                                        <img src="images/mark1.png" alt className="mark1" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/ceieoeKcuQzCfn6u6" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Jizan</span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2120
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det8">
                                        <img src="images/mark1.png" alt className="mark1" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/vR7E2TK4qKWNA6pX9" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Madinah</span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2121
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det9">
                                        <img src="images/mark1.png" alt className="mark1" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://maps.app.goo.gl/L57qsFEvf9evbL2j8" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Dammam Flagship</span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2310
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det10">
                                        <img src="images/mark1.png" alt className="mark1" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://maps.app.goo.gl/sFisLUGy57VwAGBf7" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Makkah</span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2311
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det11">
                                        <img src="images/mark1.png" alt className="mark1" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/813z44o4jMcCj5Tq6" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Riyadh</span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2127
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det12">
                                        <img src="images/mark1.png" alt className="mark1" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/xVAuqaatJXyL1LRm7" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Neom</span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2186
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det13">
                                        <img src="images/mark1.png" alt className="mark1" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://maps.app.goo.gl/558q3EUA21KRyEX67" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Bahra</span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2312
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="pscs-express">
                                    <div className="loac-det loac-det4">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/zkruvvvMBN82" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Dammam​ </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 1740
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det5">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/obFzY4E9vGR2" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Tuwal​ </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 1213
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det6">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/VyJCbzrePYVdKMze6" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Kharj​ </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2075
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det14">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/RnbS8Ffb8i12" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Jeddah </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 1147
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det15">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/RnbS8Ffb8i12" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Jeddah </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 1758
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det16">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/fxZgChFUjBF2" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Riyadh </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 1760
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det17">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/eRiFQZrK5292" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Khamis Mushayat </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 1796
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det18">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/hC4w2uNVCTB2" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Dammam </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 1821
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det19">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/BUcsgs32HjD2" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Jeddah </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 1830
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det20">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/4BkCs3" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Dammam </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2026
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="loac-det loac-det21">
                                        <img src="images/mark2.png" alt className="mark2.png" />
                                        <ul>
                                            <li>
                                                <strong>
                                                    <a href="https://goo.gl/maps/AXpYzAzPfRExzhXE6" target="_blank">Google Map</a>
                                                </strong>
                                            </li>
                                            <li>
                                                <b>City:</b>
                                                <span>Saabar </span>
                                            </li>
                                            <li>
                                                <b>Station No:</b> 2039
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div >
    )
}

export default Services
