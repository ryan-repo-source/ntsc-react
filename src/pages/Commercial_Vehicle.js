import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import Slider from 'react-slick';
import { Context } from '../context/context';
import menu from '../json/translate.json';
import Loader from '../components/Loader';

function Commercial_Vehicle() {

    const { getcommercialData, cmsCommercial, language, renderHTML } = Context();
    useEffect(() => {
        getcommercialData();
    }, [language]);

    var vehicle_slider = {
        dots: false,
        arrows: true,
        infinite: true,
        autoplay: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        speed: 300,
    };

    var commercial_slider_cargo = {
        dots: false,
        arrows: true,
        rtl: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        speed: 300,
    };

    if (cmsCommercial == null) {
        return <Loader />
    }

    return (
        <div>
            <section className="comm-ban">
                <div className="vehicle-slider">
                    <Slider {...vehicle_slider}>
                        {cmsCommercial.commercial_sliders.map((item) => {
                            return <div>
                                <div className="veh-box">
                                    <img src={`${item.image}`} alt />
                                    <h1><span className=" green">{item.heading}</span> <br /> {item.sub_heading}</h1>
                                </div>
                            </div>
                        })}
                    </Slider>
                </div>
            </section>
            <section className="commercial-veh">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="commer-heading">
                                {renderHTML(cmsCommercial.vehicle_content[0].description)}
                            </div>
                            <div className="commer-wrap">
                                <ul className="nav nav-tabs" id="myTab" role="tablist">
                                    {cmsCommercial.commercial_vehicle.map((item, key) => {
                                        return <li className="nav-item" role="presentation" key={key}>
                                            <button className={`nav-link ${key === 0 ? "active" : ""}`} id={`home-tab${key}`} data-bs-toggle="tab" data-bs-target={`#home${key}`} type="button" role="tab" aria-controls="home" aria-selected="true">{item.title}</button>
                                        </li>
                                    })}
                                </ul>
                                <div className="tab-content" id="myTabContent">
                                    {cmsCommercial.commercial_vehicle.map((items, key) => {
                                        return <div className={`tab-pane fade ${key === 0 ? "show active" : ""}`} id={`home${key}`} role="tabpanel" aria-labelledby={`home-tab${key}`} key={key}>
                                            <div className="commercial-slider-cargo">
                                                <Slider {...commercial_slider_cargo}>
                                                    {items.vehicles.map((itm) => {
                                                        return <div>
                                                            <div className="comm-box">
                                                                <div className="comm-cargo-img">
                                                                    <img src={`${itm.primaryimage}`} alt />
                                                                </div>
                                                                <div className="comm-cargo-info">
                                                                    <h3>
                                                                        {itm.title}
                                                                    </h3>
                                                                    {renderHTML(itm.description)}
                                                                </div>
                                                                <div className="explore-btn">
                                                                    <Link to={`/vehicle-detail/${items.id}/${itm.id}`} className="btn1 gred wow bounceIn">{menu.btn.explore_more[language]}<span className="design-line" /></Link>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    })}
                                                </Slider>
                                            </div>
                                        </div>
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
            </section >
        </div >
    )
}

export default Commercial_Vehicle
