import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import { Context } from '../context/context';
import Loader from '../components/Loader';
import menu from '../json/translate.json';
import axios from 'axios';

function Home() {

    const { language, getHomeData, cmsHome, renderHTML, API_BASE_URL } = Context();

    useEffect(() => {
        getHomeData();
    }, [language]);

    useEffect(() => {
        const tabItems = document.querySelectorAll('.tab-uper ul.nav.nav-tabs > li');
        const tabContainer = document.querySelector('.tab-uper ul.nav.nav-tabs');

        tabItems.forEach((tabItem, index) => {
            tabItem.addEventListener('click', () => {
                const totalTabs = tabItems.length;
                const percentage = (index * 100) / totalTabs;
                const rotation = (percentage * 360) / 100;

                if (rotation === 0) {
                    tabContainer.style.transition = 'none';
                    tabContainer.style.transform = `rotate(${rotation}deg)`;
                    tabItems.forEach((item) => {
                        item.style.transform = `rotate(-${rotation}deg)`;
                    });
                } else {
                    tabContainer.style.transition = '1s all';
                    tabContainer.style.transform = `rotate(${rotation}deg)`;
                    tabItems.forEach((item) => {
                        item.style.transform = `rotate(-${rotation}deg)`;
                    });
                }
            });
        });
    }, [cmsHome]);

    var leader_slider = {
        dots: false,
        arrows: true,
        infinite: true,
        speed: 300,
        slidesToShow: 4,
        slidesToScroll: 1,
        responsive: [{
            breakpoint: 1200,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 1,
                infinite: true,
                dots: false
            }
        },
        {
            breakpoint: 992,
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

    const [formData, setFormData] = useState({
        first_name: '',
        email: '',
        message: '',
    });

    const [status, setStatus] = useState({ success: null, message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_BASE_URL}inquiry`, formData);
            setStatus({ success: true, message: 'Message sent successfully!' });
            setFormData({ first_name: '', email: '', message: '' });
        } catch (error) {
            setStatus({ success: false, message: 'Failed to send message. Please try again.' });
        }
    };

    if (cmsHome === null) {
        return <Loader />
    }
    return (
        <div>
            <section className="main_slider">
                <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <video muted="muted" autoPlay="autoplay" loop="loop">
                                <source src={`${cmsHome.home_banner.video}`} type="video/mp4" />
                            </video>
                            <div className="carousel-caption">
                                <div className="container">
                                    <div className="row">
                                        <div className="col-xs-12 col-sm-6 col-md-6 align-self-center">
                                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                                <h1>{cmsHome.home_banner.title} <span className="d-block green">{cmsHome.home_banner.subtext}</span></h1>
                                                <p>{cmsHome.home_banner.text}</p>
                                                {
                                                    (!cmsHome.home_banner.button_name || !cmsHome.home_banner.button_link) ? (
                                                        <Link to="#" className="btn1" aria-disabled="true">
                                                            {menu.btn.find_out_how[language]} <span className="design-line" />
                                                        </Link>
                                                    ) : (
                                                        <Link to={cmsHome.home_banner.button_link} className="btn1">
                                                            {cmsHome.home_banner.button_name} <span className="design-line" />
                                                        </Link>
                                                    )
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bottom-ban">
                    A <img src="images/ban-logo.png" alt className="ban-logo" /> Company
                </div>
            </section>
            <section className="about-us">
                <div className="container">
                    <div className="top-heading">
                        {renderHTML(cmsHome.home_content[0].title)}
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="abt-wrap">
                                <div className="row align-items-center">
                                    <div className="col-md-6">
                                        <div className="abt-text">
                                            {renderHTML(cmsHome.home_content[0].description)}
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="screen1">
                                            <img src={`${cmsHome.home_content[0].image}`} alt className="screen1" />
                                            <video muted="muted" controls autoPlay="autoplay" loop="loop">
                                                <source src={`${cmsHome.home_content[0].video}`} type="video/mp4" />
                                            </video>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <Link to="/about" className="btn1">{menu.btn.find_out_how[language]}<span className="design-line" /></Link>
                        </div>
                    </div>
                </div>
            </section>
            <section className="custom-tabs">
                <div className="container">
                    <div className="custom-wrap-tab">
                        <div className="arr-down">
                            <svg height={140} width={140}>
                                <circle
                                    className="circle"
                                    cx={60}
                                    cy={60}
                                    r={53}
                                    stroke="#1e71b8"
                                    strokeWidth={5}
                                    fillOpacity={0}
                                />
                            </svg>
                        </div>
                        <div className="row">
                            <div className="col-md-8 offset-md-2 p-0">
                                <div className="tab-uper">
                                    <ul className="nav nav-tabs">
                                        {(() => {
                                            const arr = cmsHome.home_serv;
                                            const listItems = [];
                                            let ind = 0;
                                            for (let i = 0; i < 8; i++) {
                                                if (i === 5) {
                                                    ind = 0;
                                                }
                                                listItems.push(
                                                    <li className="nav-item" key={i}>
                                                        <a href={`#home2${i}`} className={`nav-link ${i === 0 ? "active" : ""}`} data-bs-toggle="tab">
                                                            <span className="wow bounceIn">
                                                                <img src={arr[ind].image} alt="" />
                                                            </span>
                                                        </a>
                                                    </li>
                                                );
                                                ind++;
                                            }
                                            return listItems;
                                        })()}
                                    </ul>
                                </div>
                            </div>
                            <div className="tab-content">
                                {(() => {
                                    const arr = cmsHome.home_serv;
                                    const listItems = [];
                                    let ind = 0;
                                    for (let i = 0; i < 8; i++) {
                                        if (i === 5) {
                                            ind = 0;
                                        }
                                        listItems.push(
                                            <div className={`tab-pane fade ${i === 0 ? "show active" : ""}`} id={`home2${i}`} key={i}>
                                                <div className="tab-box">
                                                    <h4>{arr[ind].name}</h4>
                                                    <p>{renderHTML(arr[ind].description)}</p>
                                                </div>
                                            </div>
                                        );
                                        ind++;
                                    }
                                    return listItems;
                                })()}
                            </div>
                        </div>
                    </div>
                    <div className="pointer-services">
                        <div className="row">
                            <div className="col-md-3">
                                <div className="pointer">
                                    <h5>{cmsHome.home_content[2].title}</h5>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="pointer">
                                    <h5>{cmsHome.home_content[3].title}</h5>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="pointer">
                                    <h5>{cmsHome.home_content[4].title}</h5>
                                </div>
                            </div>
                            <div className="col-md-3">
                                <div className="pointer">
                                    <h5>{cmsHome.home_content[5].title}</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="leadership">
                <div className="container">
                    <div className="row">
                        <div className="col-md-7">
                            <div className="top-heading">
                                <h2 className="bog-title">{renderHTML(cmsHome.home_content[6].title)}</h2>
                                <p>{cmsHome.home_content[6].short_description}</p>
                            </div>
                        </div>
                    </div>
                    <div className="leader_slider">
                        <Slider {...leader_slider}>
                            {cmsHome.home_leader.map((items) => {
                                return <div>
                                    <div className="leader-wrap">
                                        <div className="leader-img">
                                            <img src={`${items.image}`} alt />
                                        </div>
                                        <div className="leader-content">
                                            <h4> {items.name} <span>{items.designation}</span></h4>
                                        </div>
                                        <div className="leader-links">
                                            <div className="rkt">
                                                {
                                                    items.linkedin === null ? <Link to="https://www.linkedin.com/in/garybflom/" target='_blank' className="wow bounceIn"><i className="fab fa-linkedin-in" /></Link> : <Link to={items.linkedin} target='_blank' className="wow bounceIn"><i className="fab fa-linkedin-in" /></Link>
                                                }
                                            </div>
                                            <Link to="https://www.linkedin.com/authwall?trk=bf&trkInfo=AQFvYKmFqKY3eQAAAZOrrV3wuB1P15n9qxdA0dCISpkPNN6E2gZrdFrN3Pt5ssmeNYVCOoAyZFwYwfC20ZMXxPOS5Y_eUahK0Kj8ialIwsiQAHhaJSfX8X4tzUVBPBatv1rbk2c=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fgarybflom%2F" target='_blank' className="btn1">{menu.btn.read_more[language]}</Link>
                                        </div>
                                    </div>
                                </div>
                            })}
                        </Slider>
                    </div>
                </div>
            </section>
            <section className="corporation">
                <div className="container">
                    <h2 className="big-title wow bounceIn">{renderHTML(cmsHome.home_content[7].subtitle)}</h2>
                    <div className="coporat-wrap">
                        <div className="row">
                            <div className="col-md-4">
                                <h4 className="wow bounceIn">{cmsHome.home_content[5].title}</h4>
                            </div>
                            <div className="col-md-4">
                                <h4 className="wow bounceIn">{cmsHome.home_content[3].title}</h4>
                            </div>
                            <div className="col-md-4">
                                <h4 className="wow bounceIn">{cmsHome.home_content[4].title}</h4>
                            </div>
                        </div>
                    </div>
                    <div className="make-happern">
                        <h3>{cmsHome.home_content[7].short_description}</h3>
                        <Link to="#" className="btn1 gred wow bounceIn">{menu.btn.find_out_how[language]} <span className="design-line" /></Link>
                    </div>
                </div>
            </section>
            <section className="question-sec">
                <div className="container">
                    <div className="quest-wrap">
                        <div className="row">
                            <div className="col-md-6">
                                <div className="ques-text">
                                    <h2 className="big-title">{renderHTML(cmsHome.home_content[8].title)}</h2>
                                    <h4>{cmsHome.home_content[8].subtitle}</h4>
                                    <p>{cmsHome.home_content[8].short_description}</p>
                                    <form onSubmit={handleSubmit}>
                                        <input type="text" name="first_name" placeholder="Name:" value={formData.first_name}
                                            onChange={handleChange} required />
                                        <input type="text" name="email" placeholder="Email Address:" value={formData.email}
                                            onChange={handleChange} required />
                                        <textarea name="message" placeholder="Message:" value={formData.message}
                                            onChange={handleChange} required />
                                        <button className="btn1 btn2" type='submit'>{menu.btn.submit[language]}</button>
                                    </form>
                                    {status.message && (
                                        <p className={status.success ? 'success-message' : 'error-message'}>
                                            {status.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="quest-img">
                                    <img src="images/mail2.png" alt className="ques-mail wow bounceIn" data-wow-duration="1s" />
                                    <img src="images/mail2.png" alt className="ques-mail ques-mail2 wow bounceIn" data-wow-duration="1s" />
                                    <img src="images/mail2.png" alt className="ques-mail ques-mail3 wow bounceIn" data-wow-duration="1s" />
                                    <img src="images/hand.png" alt className="ques-img1" />
                                    <img src="images/mail.png" alt className="ques-img2" />
                                    <img src="images/mail2.png" alt className="ques-mail ques-mail4 wow bounceIn" data-wow-duration="1s" />
                                    <img src="images/mail2.png" alt className="ques-mail ques-mail5 wow bounceIn" data-wow-duration="1s" />
                                    <img src="images/mail2.png" alt className="ques-mail ques-mail6 wow bounceIn" data-wow-duration="1s" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
