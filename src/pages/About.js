import React, { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick';
import { Context } from '../context/context';
import Loader from '../components/Loader';

function About() {

    const { cmsAbout, renderHTML, getAboutData, language, IMAGES_BASE_URL } = Context();

    useEffect(() => {
        getAboutData();
    }, [language]);

    var history_slider = {
        dots: false,
        arrows: false,
        infinite: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 0,
        speed: 5000,
        pauseOnHover: false,
        cssEase: 'linear',
        responsive: [{
            breakpoint: 1024,
            settings: {
                slidesToShow: 4,
                slidesToScroll: 1,
                infinite: true,
                dots: false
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
                slidesToScroll: 1
            }
        }
        ]
    };

    var adg_today = {
        dots: false,
        arrows: false,
        infinite: true,
        slidesToShow: 6,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 0,
        speed: 5000,
        pauseOnHover: false,
        cssEase: 'linear',
        responsive: [{
            breakpoint: 1024,
            settings: {
                slidesToShow: 4,
                slidesToScroll: 1,
                infinite: true,
                dots: false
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
                slidesToScroll: 1
            }
        }
        ]
    };

    var leadership_list = {
        dots: false,
        arrows: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        centerMode: true,
        centerPadding: '0px',
        speed: 300,
        responsive: [{
            breakpoint: 1024,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                infinite: true,
                dots: false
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
                slidesToScroll: 1
            }
        }
        ]
    };

    const aldab_port_logo = {
        dots: false,
        arrows: true,
        autoPlay: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        speed: 300,
    };

    const aldab_portf = {
        dots: false,
        arrows: false,
        infinite: true,
        autoplay: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        speed: 300,
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 3 },
            },
            {
                breakpoint: 600,
                settings: { slidesToShow: 2 },
            },
            {
                breakpoint: 480,
                settings: { slidesToShow: 1 },
            },
        ],
    };

    const [VideoAttributes, SetVideoAttributes] = useState({});
    const videoRef = useRef(null);

    const TbClick = (tabBtns) => {
        if (tabBtns === 'nav-contact-tab') {
            SetVideoAttributes({
                loop: true,
                autoPlay: true,
                controls: true,
            });
        } else {
            SetVideoAttributes({});
            if (videoRef.current) {
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
            }
        }
    };

    useEffect(() => {
        if (VideoAttributes.autoPlay && videoRef.current) {
            videoRef.current.play();
        }
    }, [VideoAttributes]);

    if (cmsAbout === null) {
        return <Loader />
    }

    return (
        <div>
            <section className="inn-banner abt-banner" style={{ backgroundImage: `url(${cmsAbout.about_banner.image_2})` }}>
                <div className="container">
                    <div className="row">
                        <div className="col-xs-12 col-sm-6 col-md-6 align-self-center">
                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                <h1>{cmsAbout.about_banner.title}</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="inner-about">
                <div className="container">
                    <div className="row">
                        <div className="col-md-5">
                            <div className="abt-wave">
                                <h2>{cmsAbout.about_content[0].title}</h2>
                                {renderHTML(cmsAbout.about_content[0].description)}
                                <div className="wave-box">
                                    <div className="circle delay1" />
                                    <div className="circle delay2" />
                                    <div className="circle delay3" />
                                    <div className="circle delay4" />
                                </div>
                            </div>
                        </div>
                        <div className="col-md-7">
                            <div className="wrk-philosphy">
                                <h3>{cmsAbout.about_content[1].title}</h3>
                                {renderHTML(cmsAbout.about_content[1].description)}
                            </div>
                            <div className="abt-counter">
                                <ul>
                                    <li>
                                        <div className="plus wow bounceInLeft" data-target={cmsAbout.about_content[2].subtitle}>
                                            <span className="counter">
                                                {cmsAbout.about_content[2].subtitle}
                                            </span>
                                        </div>
                                        <h3>
                                            {cmsAbout.about_content[2].title}
                                        </h3>
                                    </li>
                                    <li>
                                        <div className="plus wow bounceInDown" data-target={cmsAbout.about_content[3].subtitle}>
                                            <span className="counter">
                                                {cmsAbout.about_content[3].subtitle}
                                            </span>
                                        </div>
                                        <h3>
                                            {cmsAbout.about_content[3].title}
                                        </h3>
                                    </li>
                                    <li>
                                        <div className="plus wow bounceInDown" data-target={cmsAbout.about_content[4].subtitle}>
                                            <span className="counter">
                                                {cmsAbout.about_content[4].subtitle}
                                            </span>
                                        </div>
                                        <h3>
                                            {cmsAbout.about_content[4].title}
                                        </h3>
                                    </li>
                                </ul>
                            </div>
                            <img src={`${cmsAbout.about_content[1].image}`} alt className="petro1" style={{ width: '120px', }} />
                        </div>
                    </div>
                </div>
            </section>
            <section className="history-comp">
                <img src={`${cmsAbout.about_content[5].image_2}`} alt className="his-6" />
                <div className="his-img">
                    <img src={`${cmsAbout.about_content[5].image}`} alt />
                </div>
                <div className="container">
                    <div className="hist-top">
                        <h2>{cmsAbout.about_content[5].title}</h2>
                        <p>{cmsAbout.about_content[5].short_description}</p>
                    </div>
                </div>
                <div className="container-fluid p-0">
                    <div className="history-slider">
                        <Slider {...history_slider}>
                            {
                                cmsAbout.about_histories.map((item, index) => {
                                    return (
                                        <div key={index}>
                                            <div className={index % 2 === 0 ? "his-box" : "his-box his-box2"}>
                                                {index % 2 === 0 ? (
                                                    <>
                                                        <img
                                                            src={`${IMAGES_BASE_URL}${item.image}`}
                                                            alt=""
                                                        />
                                                        <h4>
                                                            {item.year} <span>{item.subtitle}</span>
                                                        </h4>
                                                    </>
                                                ) : (
                                                    <>
                                                        <h4>
                                                            {item.year} <span>{item.subtitle}</span>
                                                        </h4>
                                                        <img
                                                            src={`${IMAGES_BASE_URL}${item.image}`}
                                                            alt=""
                                                        />
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })
                            }
                        </Slider>
                    </div>
                </div>
            </section>
            <section className="cpmany-all">
                <nav className="abt-tabs">
                    <div className="nav nav-tabs" id="nav-tab" role="tablist">
                        <button className="nav-link active" onClick={() => TbClick('nav-home-tab')} id="nav-home-tab" data-bs-toggle="tab" data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home" aria-selected="true">
                            <div className="card-wrap">
                                <div className="card-header one">
                                    <h2>1</h2>
                                    <img src={`${cmsAbout.about_companies[0].image}`} alt />
                                </div>
                                <div className="card-content">
                                    <h1 className="card-title">{cmsAbout.about_companies[0].title}</h1>
                                </div>
                            </div>
                        </button>
                        <button className="nav-link" onClick={() => TbClick('nav-profile-tab')} id="nav-profile-tab" data-bs-toggle="tab" data-bs-target="#nav-profile" type="button" role="tab" aria-controls="nav-profile" aria-selected="false">
                            <div className="card-wrap">
                                <div className="card-header one">
                                    <h2>2</h2>
                                    <img src={`${cmsAbout.about_companies[1].image}`} alt />
                                </div>
                                <div className="card-content">
                                    <h1 className="card-title">{cmsAbout.about_companies[1].title}</h1>
                                </div>
                            </div>
                        </button>
                        <button className="nav-link" onClick={() => TbClick('nav-contact-tab')} id="nav-contact-tab" data-bs-toggle="tab" data-bs-target="#nav-contact" type="button" role="tab" aria-controls="nav-contact" aria-selected="false">
                            <div className="card-wrap card-wrap2">
                                <div className="card-header one">
                                    <h2>3</h2>
                                    <img src={`${cmsAbout.about_companies[1].image}`} alt />
                                </div>
                                <div className="card-content">
                                    <h1 className="card-title">{cmsAbout.about_companies[2].title}</h1>
                                </div>
                            </div>
                        </button>
                    </div>
                </nav>
                <div className="tab-content" id="nav-tabContent">
                    <div className="tab-pane fade show active " id="nav-home" role="tabpanel" aria-labelledby="nav-home-tab">
                        <div className="container">
                            <div className="abt-adg">
                                <div className="row">
                                    <div className="col-md-8 offset-md-2">
                                        <h2 className="dark-gren">{cmsAbout.about_content[6].title}</h2>
                                        <p>{cmsAbout.about_content[6].description}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {renderHTML(cmsAbout.about_content[7].title)}
                        <div className="adg-today">
                            <Slider {...adg_today}>
                                {cmsAbout.about_abgmarket.map((abg) => {
                                    return <div>
                                        <div className="adg-logo">
                                            <img src={`${abg.image}`} alt />
                                            <h6>{abg.name}</h6>
                                        </div>
                                    </div>
                                })}
                            </Slider>
                        </div>
                        <div className="container">
                            {renderHTML(cmsAbout.about_content[8].title)}
                            <div className="aldab-portf">
                                <Slider {...aldab_portf}>
                                    {cmsAbout.about_portfolio.map((items) => {
                                        return <div>
                                            <div className="card-wrapper ">
                                                <div className="card-header">
                                                    <h1 className="card-header-text2">{items.title}</h1>
                                                    <ul className="aldab-port-logo">
                                                        <Slider {...aldab_port_logo}>
                                                            {items.images.map((itm) => {
                                                                return <div>
                                                                    <img src={`${itm.url}`} alt />
                                                                </div>
                                                            })}
                                                        </Slider>
                                                    </ul>
                                                </div>
                                                <div className="card-footer">
                                                    <div className="footer-content-wrap">
                                                        <div className="footer-text-wrap">
                                                            <h1>01</h1>
                                                        </div>
                                                        <i className="fas fa-angle-double-right" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    })}
                                </Slider>
                            </div>
                        </div>
                    </div>
                    <div className="tab-pane fade " id="nav-profile" role="tabpanel" aria-labelledby="nav-profile-tab">
                        <div className="over-view-petromin">
                            <section className="road-map">
                                <div className="container">
                                    <div className="for-line for-aftr">
                                        <div className="row">
                                            <div className="col-md-6 wow fadeInLeft" data-wow-duration="2s">
                                                <div className="rd-map-text">
                                                    <img src={`${cmsAbout.about_content[9].image}`} alt className="rm1" style={{ width: "150px" }} />
                                                    <h3>{cmsAbout.about_content[9].title}</h3>
                                                </div>
                                            </div>
                                            <div className="col-md-6 wow fadeInLeft" data-wow-duration="2s">
                                                <div className="road-mao-img">
                                                    <img src={`${cmsAbout.about_content[9].image_2}`} alt />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section className="leader-tree">
                                <div className="his-img">
                                    <img src="images/h5.png" alt />
                                </div>
                                <div className="container">
                                    <h2 className="dark-gren">{cmsAbout.about_content[20].title}</h2>
                                    <div className="row justify-content-center">
                                        <div className="col-md-4">
                                            <div className="leader-box main-ceo">
                                                <div className="leader-imgg">
                                                    <img src={`${cmsAbout.about_content[20].image}`} alt />
                                                </div>
                                                <h3>{cmsAbout.about_content[20].subtitle} </h3>
                                            </div>
                                        </div>
                                        <div className="col-md-9">
                                            <div className="leadership-list">
                                                <Slider {...leadership_list}>
                                                    {cmsAbout.about_leader.map((item) => {
                                                        return <div>
                                                            <div className="leader-box">
                                                                <div className="leader-imgg">
                                                                    <img src={`${item.image}`} alt />
                                                                </div>
                                                                {renderHTML(item.description)}
                                                            </div>
                                                        </div>
                                                    })
                                                    }
                                                </Slider>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section className="road-map mission">
                                <div className="container">
                                    <div className="for-line">
                                        <div className="row align-items-center">
                                            <div className="col-md-6">
                                                <div className="road-mao-img">
                                                    <img src={`${cmsAbout.about_content[10].image_2}`} alt />
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="rd-map-text">
                                                    <img src={`${cmsAbout.about_content[10].image}`} alt className="rm1" style={{ width: "150px" }} />
                                                    <h3>{cmsAbout.about_content[10].title}</h3>
                                                    {renderHTML(cmsAbout.about_content[10].description)}
                                                    <div className="accordion" id="accordionExample">
                                                        <div className="accordion-item">
                                                            <h2 className="accordion-header" id="headingOne">
                                                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne"> {cmsAbout.about_content[11].title} </button>
                                                            </h2>
                                                            <div id="collapseOne" className="accordion-collapse collapse " aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                                                                <div className="accordion-body">
                                                                    {renderHTML(cmsAbout.about_content[11].description)}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="accordion-item">
                                                            <h2 className="accordion-header" id="headingTwo">
                                                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo"> {cmsAbout.about_content[12].title} </button>
                                                            </h2>
                                                            <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                                                                <div className="accordion-body">
                                                                    {renderHTML(cmsAbout.about_content[12].description)}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-12">
                                                <div className="abt-counter miss-count">
                                                    <ul>
                                                        <li>
                                                            <div className="plus wow bounceInLeft" data-target={4}>+ <span className="counter">{cmsAbout.about_content[13].subtitle}</span>
                                                            </div>
                                                            <h3>{cmsAbout.about_content[13].title}</h3>
                                                        </li>
                                                        <li>
                                                            <div className="plus wow bounceInLeft" data-target={4}>+ <span className="counter">{cmsAbout.about_content[2].subtitle}</span>
                                                            </div>
                                                            <h3> {cmsAbout.about_content[2].title} </h3>
                                                        </li>
                                                        <li>
                                                            <div className="plus wow bounceInDown" data-target={42000}>
                                                                <span className="counter">{cmsAbout.about_content[3].subtitle}</span>
                                                            </div>
                                                            <h3> {cmsAbout.about_content[3].title} </h3>
                                                        </li>
                                                        <li>
                                                            <div className="plus wow bounceInLeft" data-target={4}>+ <span className="counter">{cmsAbout.about_content[4].subtitle}</span> </div>
                                                            <h3> {cmsAbout.about_content[4].title} </h3>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div >
                    <div className="tab-pane fade" id="nav-contact" role="tabpanel" aria-labelledby="nav-contact-tab">
                        <div className="overview-ntsc">
                            <div className="leaf-tree">
                                <h2>About Ntsc</h2>
                                <div id="leaves">
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                    <i />
                                </div>
                                <ul className="ul-plant">
                                    <li className="ul-plant_leaf" style={{ '--leaf-color': '#48AE27' }}>{cmsAbout.about_content[14].title} <div className="leaf-content">
                                        <p>{cmsAbout.about_content[14].description}</p>
                                    </div>
                                    </li>
                                    <li className="ul-plant_leaf" style={{ '--leaf-color': '#3D9120' }}>{cmsAbout.about_content[15].title}<div className="leaf-content leaf-content-why">
                                        {renderHTML(cmsAbout.about_content[15].description)}
                                    </div>
                                    </li>
                                    <li className="ul-plant_leaf" style={{ '--leaf-color': '#2F7418' }}>{cmsAbout.about_content[16].title}<div className="leaf-content leaf-content-Vision">
                                        {renderHTML(cmsAbout.about_content[16].description)}
                                    </div>
                                    </li>
                                    <li className="ul-plant_leaf" style={{ '--leaf-color': '#235714' }}>{cmsAbout.about_content[17].title} <div className="leaf-content leaf-content-Goals">
                                        {renderHTML(cmsAbout.about_content[17].description)}
                                    </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="todo-par todo-cont">
                                <div className="video-wrapper">
                                    <video className="blob-state-idle" preload="auto" loop playsInline autoPlay muted>
                                        <source src="images/idle.webm" type=" video /webm" />
                                    </video>
                                    <img src={`${cmsAbout.about_content[18].image}`} alt className="round-ntsc" />
                                    <div className="box-one">
                                        <div id="toggleBox">
                                            <h3>{cmsAbout.about_content[19].title}</h3>
                                            {renderHTML(cmsAbout.about_content[19].description)}
                                        </div>
                                    </div>
                                    <div className="box-two">
                                        <div id="toggleBox2">
                                            <h3>{cmsAbout.about_content[18].title}</h3>
                                            {renderHTML(cmsAbout.about_content[18].description)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="todo-par">
                                <video className="todo-bg" preload="auto" ref={videoRef} {...VideoAttributes}>
                                    <source src={`${cmsAbout.about_content[19].video}`} type="video/webm" />
                                </video>
                            </div>
                        </div>
                    </div>
                </div >
            </section >
        </div >
    )
}

export default About
