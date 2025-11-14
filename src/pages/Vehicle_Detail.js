import React, { useEffect, useState } from 'react'
import Slider from 'react-slick';
import { Fancybox } from "@fancyapps/ui";
import { Context } from '../context/context';
import { useParams } from 'react-router-dom';
import Loader from '../components/Loader';

function Vehicle_Detai() {
    const { c_id, v_id } = useParams();
    const [vehicle, setVehicle] = useState(null);
    const { getcommercialData, cmsCommercial, language, renderHTML, IMAGES_BASE_URL } = Context();

    useEffect(() => {
        getcommercialData();
    }, [language]);


    useEffect(() => {
        Fancybox.bind("[data-fancybox]", {});
        return () => {
            Fancybox.destroy();
        };
    }, []);

    useEffect(() => {
        if (cmsCommercial !== null) {
            const v = cmsCommercial.commercial_vehicle.filter(item => item.id == c_id)[0].vehicles.filter(vehicle => vehicle.id == v_id);
            setVehicle(v[0]);
        }
    }, [c_id, v_id, cmsCommercial])

    var exterior_slider = {
        dots: true,
        arrows: true,
        infinite: true,
        autoplay: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        speed: 300,
    };
    if (vehicle === null) {
        return <Loader />
    }
    return (
        <div>
            <section className="veh-det-ban" style={{ backgroundImage: `url(${vehicle.innerimage})` }}>
                <div className="container">
                    <div className="det-ban-text">
                        <img src={`${vehicle.logo}`} alt="" style={{ width: "100px" }} />
                        <h2>{vehicle.subtitle}</h2>
                        <h3>{vehicle.model}</h3>
                    </div>
                </div>
            </section>
            <section className="vehicle-detail">
                <ul className="nav nav-tabs" id="myTab" role="tablist">
                    <li className="nav-item" role="presentation">
                        <button className="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home" type="button" role="tab" aria-controls="home" aria-selected="true">EXTERIOR</button>
                    </li>
                    <li className="nav-item" role="presentation">
                        <button className="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile" type="button" role="tab" aria-controls="profile" aria-selected="false">Interior</button>
                    </li>
                    <li className="nav-item" role="presentation">
                        <button className="nav-link" id="contact-tab" data-bs-toggle="tab" data-bs-target="#contact" type="button" role="tab" aria-controls="contact" aria-selected="false">Performance</button>
                    </li>
                    <li className="nav-item" role="presentation">
                        <button className="nav-link " id="specifications-tab" data-bs-toggle="tab" data-bs-target="#specifications" type="button" role="tab" aria-controls="specifications" aria-selected="false">Specifications</button>
                    </li>
                </ul>
                <div className="row">
                    <div className="col-md-12">
                        <div className="veh-det-wrap">
                            <div className="tab-content" id="myTabContent">
                                <div className="tab-pane fade show active" id="home" role="tabpanel" aria-labelledby="home-tab">
                                    <div className="exterior-wrap">
                                        <div className="exterior-text">
                                            <h3>Exterior</h3>
                                            <p>{vehicle.exterior_description}</p>
                                        </div>
                                        <div className="exterior-slider for-arr">
                                            <Slider {...exterior_slider}>
                                                {vehicle.exterior_images.map((items) => {
                                                    return <div>
                                                        <img src={`${IMAGES_BASE_URL}${items.image}`} alt />
                                                    </div>
                                                })}
                                            </Slider>
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane fade " id="profile" role="tabpanel" aria-labelledby="profile-tab">
                                    <div className="exterior-wrap">
                                        <div className="exterior-text">
                                            <h3>Interior</h3>
                                            <p>{vehicle.interior_description}</p>
                                        </div>
                                        <div className="exterior-slider for-arr">
                                            <Slider {...exterior_slider}>
                                                {vehicle.interior_images.map((items) => {
                                                    return <div>
                                                        <img src={`${IMAGES_BASE_URL}${items.image}`} alt />
                                                    </div>
                                                })}
                                            </Slider>
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane fade" id="contact" role="tabpanel" aria-labelledby="contact-tab">
                                    <div className="perf-wrap">
                                        <p>{vehicle.performance}</p>
                                        <img src={`${vehicle.performance_image}`} alt />
                                    </div>
                                </div>
                                <div className="tab-pane fade" id="specifications" role="tabpanel" aria-labelledby="specifications-tab">
                                    <div className="container">
                                        <div className="key-specification">
                                            <div className="row">
                                                {vehicle.spec_images.map((items) => {
                                                    return <div className="col-md-6">
                                                        <div className="spec-img">
                                                            <img src={`${IMAGES_BASE_URL}${items.image}`} alt />
                                                        </div>
                                                    </div>
                                                })}
                                            </div>
                                            <h3>{cmsCommercial.vehicle_detail[0].title}</h3>
                                            <div className="spec-points">
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        {renderHTML(vehicle.specification)}
                                                        {renderHTML(vehicle.transmission)}
                                                        {renderHTML(vehicle.insurance)}
                                                    </div>
                                                    <div className="col-md-6">
                                                        {renderHTML(vehicle.spec_performance)}
                                                        {renderHTML(vehicle.capacities)}
                                                    </div>
                                                    <div className="col-md-12">
                                                        <h3>{cmsCommercial.vehicle_detail[0].subtitle}</h3>
                                                        {renderHTML(vehicle.consumption)}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Vehicle_Detai
