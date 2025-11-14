import React, { useEffect } from 'react'
import Slider from 'react-slick';
import { Context } from '../context/context';
import Loader from '../components/Loader';

function Darb() {

    const { language, getdarbData, cmsDarb, renderHTML } = Context();

    useEffect(() => {
        getdarbData();
    }, [language]);

    var dar_diff_slider = ({
        dots: true,
        arrows: false,
        infinite: true,
        speed: 300,
        autoplay: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        responsive: [{
            breakpoint: 1024,
            settings: {
                slidesToShow: 4,
                slidesToScroll: 1,
                infinite: true,
                dots: true
            }
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 2
            }
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
                dots: false,
                slidesToScroll: 1
            }
        }
        ]
    });

    var mob_app_slider = ({
        dots: false,
        arrows: false,
        infinite: true,
        speed: 300,
        autoplay: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        responsive: [{
            breakpoint: 1024,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                infinite: true,
                dots: false
            }
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }
        ]
    });

    if (cmsDarb === null) {
        return <Loader />
    }

    return (
        <div>
            <section className="inn-banner con-ban" style={{ backgroundImage: `url(${cmsDarb.darb_banner.image_2})` }}>
                <div className="container">
                    <div className="row">
                        <div className="col-xs-12 col-sm-6 col-md-6 align-self-center">
                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                <h1>{cmsDarb.darb_banner.title}</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="darb-abt">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 wow fadeInUp" data-wow-duration="2s">
                            <div className="darb-abt-img">
                                <img src={`${cmsDarb.darb_content[0].image}`} alt />
                            </div>
                        </div>
                        <div className="col-md-6 wow fadeInDown" data-wow-duration="2s">
                            {renderHTML(cmsDarb.darb_content[0].description)}
                        </div>
                    </div>
                </div>
            </section>
            <section className="darb-abt darb-abt2">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 wow fadeInUp" data-wow-duration="2s">
                            {renderHTML(cmsDarb.darb_content[1].description)}
                        </div>
                        <div className="col-md-6 wow fadeInDown" data-wow-duration="2s">
                            <div className="darb-abt-img">
                                <img src={`${cmsDarb.darb_content[1].image}`} alt />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="darb-abt darb-abt2 darb-abt3">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 wow fadeInUp" data-wow-duration="2s">
                            <div className="darb-abt-img">
                                <img src={`${cmsDarb.darb_content[2].image}`} alt />
                            </div>
                        </div>
                        <div className="col-md-6 wow fadeInDown" data-wow-duration="2s">
                            {renderHTML(cmsDarb.darb_content[2].description)}
                        </div>
                    </div>
                </div>
            </section>
            <section className="darb-diff">
                <div className="container">
                    <div className="darb-heading">
                        <h2>UNLEASH PEAK FLEET <br /> PERFORMANCE WITH NTSC DARB CONNECT</h2>
                    </div>
                    <div className="dar-diff-slider">
                        <Slider {...dar_diff_slider}>
                            {cmsDarb.darb_fleets.map((items) => {
                                return <div>
                                    <div className="dar-diff-box"><i className="fas fa-check-circle" />
                                        <p>{items.title} </p>
                                    </div>
                                </div>
                            })}
                        </Slider>
                    </div>
                </div>
            </section>
            <section className="advance-monitoring">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 wow fadeInUp" data-wow-duration="2s">
                            <div className="adv-mon-img">
                                <img src={`${cmsDarb.darb_content[3].image}`} alt />
                            </div>
                        </div>
                        <div className="col-md-6 wow fadeInDown" data-wow-duration="2s">
                            {renderHTML(cmsDarb.darb_content[3].description)}
                        </div>
                    </div>
                </div>
            </section>
            <section className="advance-monitoring advance-monitoring2">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 wow fadeInUp" data-wow-duration="2s">
                            {renderHTML(cmsDarb.darb_content[4].description)}
                        </div>
                        <div className="col-md-6 wow fadeInDown" data-wow-duration="2s">
                            <div className="adv-mon-img">
                                <img src={`${cmsDarb.darb_content[4].image}`} alt />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="ntsc-maint">
                <div className="container">
                    <h2 className="darb-h2">{cmsDarb.darb_content[5].title}</h2>
                    <div className="row">
                        <div className="col-md-4  wow fadeInUp" data-wow-duration="2s">
                            <div className="nt-main-text">
                                {renderHTML(cmsDarb.darb_content[5].description)}
                            </div>
                        </div>
                        <div className="col-md-4 wow fadeInUp" data-wow-duration="2s">
                            <div className="ntsc-img">
                                <img src={`${cmsDarb.darb_content[6].image}`} alt />
                            </div>
                        </div>
                        <div className="col-md-4 wow fadeInDown" data-wow-duration="2s">
                            <div className="ntsc-text-2">
                                {renderHTML(cmsDarb.darb_content[6].description)}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="drab-fuleing">
                <div className="container">
                    <div className="drab-fuel-wrap">
                        <h3>{cmsDarb.darb_content[7].subtitle}</h3>
                        <div className="row">
                            <div className="col-md-3">
                                <div className="darb-fuel-text">
                                    <div className="darb-img-fuel">
                                        <span className="fuel-logo">
                                            <img src={`${cmsDarb.darb_content[8].image}`} alt style={{ width: "35px" }} />
                                        </span>
                                    </div>
                                    <h6>{cmsDarb.darb_content[8].title}</h6>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="darb-fuel-text">
                                    <div className="darb-img-fuel">
                                        <span className="fuel-logo">
                                            <img src={`${cmsDarb.darb_content[9].image}`} alt style={{ width: "35px" }} />
                                        </span>
                                    </div>
                                    <h6>{cmsDarb.darb_content[9].title}</h6>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="darb-fuel-text">
                                    <div className="darb-img-fuel">
                                        <span className="fuel-logo">
                                            <img src={`${cmsDarb.darb_content[10].image}`} alt style={{ width: "35px" }} />
                                        </span>
                                    </div>
                                    <h6>{cmsDarb.darb_content[10].title}</h6>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="darb-fuel-text">
                                    <div className="darb-img-fuel">
                                        <span className="fuel-logo">
                                            <img src={`${cmsDarb.darb_content[11].image}`} alt style={{ width: "35px" }} />
                                        </span>
                                    </div>
                                    <h6>{cmsDarb.darb_content[11].title}</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="time-tracking">
                <div className="timee-tracking-wrap">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-7  wow fadeInUp" data-wow-duration="2s">
                                {renderHTML(cmsDarb.darb_content[12].description)}
                            </div>
                            <div className="col-md-5 fadeInDown" data-wow-duration="2s">
                                <div className="time-track-img">
                                    <img src={`${cmsDarb.darb_content[12].image}`} alt />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="advance-monitoring teltemetry">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6  wow fadeInUp" data-wow-duration="2s">
                            <div className="adv-mon-img">
                                <img src={cmsDarb.darb_content[13].image} alt />
                                <img src={cmsDarb.darb_content[13].image_2} alt />
                            </div>
                        </div>
                        <div className="col-md-6  wow fadeInDown" data-wow-duration="2s">
                            {renderHTML(cmsDarb.darb_content[13].description)}
                        </div>
                    </div>
                </div>
            </section>
            <div className="for-time-mach">
                <section className="darb-mach">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-md-6  wow fadeInUp" data-wow-duration="2s">
                                {renderHTML(cmsDarb.darb_content[14].description)}
                            </div>
                            <div className="col-md-6  wow fadeInDown" data-wow-duration="2s">
                                <div className="darb-mach-img">
                                    <img src={`${cmsDarb.darb_content[14].image}`} alt />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="mega-projects govt-relation">
                    <div className="container">
                        <div className="govt-rel row">
                            <div className="col-md-4  wow fadeInUp" data-wow-duration="2s">
                                <div className="mega-wrap">
                                    <div className="mega-top">
                                        <span>01</span>
                                        <h6>{cmsDarb.darb_content[19].title}</h6>
                                    </div>
                                    {renderHTML(cmsDarb.darb_content[19].description)}
                                </div>
                            </div>
                            <div className="col-md-4  wow fadeInUp" data-wow-duration="2s">
                                <div className="mega-wrap">
                                    <div className="mega-top">
                                        <span>02</span>
                                        <h6>{cmsDarb.darb_content[20].title}</h6>
                                    </div>
                                    {renderHTML(cmsDarb.darb_content[20].description)}
                                </div>
                            </div>
                            <div className="col-md-4  wow fadeInUp" data-wow-duration="2s">
                                <div className="mega-wrap">
                                    <div className="mega-top">
                                        <span>03</span>
                                        <h6>{cmsDarb.darb_content[21].title}</h6>
                                    </div>
                                    {renderHTML(cmsDarb.darb_content[21].description)}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <section className="manag-vehicle">
                <div className="container">
                    <div className="row">
                        <div className="col-md-7  wow fadeInDown" data-wow-duration="2s">
                            <div className="mang-veh-img">
                                <img src={cmsDarb.darb_content[15].image} alt />
                            </div>
                        </div>
                        <div className="col-md-5">
                            {renderHTML(cmsDarb.darb_content[15].description)}
                        </div>
                    </div>
                </div>
            </section>
            <section className="mega-projects govt-relation auto-sche">
                <div className="container">
                    <div className="govt-rel row">
                        <div className="col-md-6">
                            <div className="mega-wrap">
                                <div className="mega-top">
                                    <h6>{cmsDarb.darb_content[16].title}</h6>
                                    <span>01</span>
                                </div>
                                {renderHTML(cmsDarb.darb_content[16].description)}
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="mega-wrap">
                                <div className="mega-top">
                                    <h6>{cmsDarb.darb_content[17].title}</h6>
                                    <span>02</span>
                                </div>
                                {renderHTML(cmsDarb.darb_content[17].description)}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="mob-app">
                <div className="container">
                    <div className="mob-app-slider">
                        <Slider {...mob_app_slider}>
                            {
                                cmsDarb.darb_mobiles.map((item) => {
                                    return <div>
                                        <div className="mob-app-wrap ">
                                            <div className="row">
                                                <div className="col-md-7">
                                                    {renderHTML(item.description)}
                                                </div>
                                                <div className="col-md-5">
                                                    <div className="aup-wrap-bx">
                                                        <img src={item.primaryimage} alt />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                })
                            }
                        </Slider>
                    </div>
                </div>
            </section>
            <section className="darb-vid-all">
                <div className="veh-videos">
                    <div className="container">
                        <div className="veh-det-title">
                            <h3>tutorial videos</h3>
                        </div>
                        <div className="veh-vid-wrap">
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="ved-box">
                                        <video width={552} controls muted disablepictureinpicture controlslist="nodownload" poster={cmsDarb.darb_content[22].image}>
                                            <source src={cmsDarb.darb_content[22].video} type="video/mp4" />
                                        </video>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="ved-box">
                                        <video width={552} controls muted disablepictureinpicture controlslist="nodownload" poster={cmsDarb.darb_content[23].image}>
                                            <source src={cmsDarb.darb_content[23].video} type="video/mp4" />
                                        </video>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="ved-box">
                                        <video width={552} controls muted disablepictureinpicture controlslist="nodownload" poster={cmsDarb.darb_content[24].image}>
                                            <source src={cmsDarb.darb_content[24].video} type="video/mp4" />
                                        </video>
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

export default Darb
