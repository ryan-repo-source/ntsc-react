import React, { useEffect } from 'react'
import Slider from 'react-slick';
import { Context } from '../context/context';
import Loader from '../components/Loader';

function Partners() {

    const { cmsPart, language, getPartnerData, renderHTML } = Context();

    useEffect(() => {
        getPartnerData();
    }, [language]);

    var recent_accmp = {
        dots: false,
        arrows: true,
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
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

    if (cmsPart === null) {
        return <Loader />
    }

    return (
        <div>
            <section className="inn-banner pat-banner" style={{ backgroundImage: `url(${cmsPart.partner_banner.image_2})` }}>
                <div className="container">
                    <div className="row">
                        <div className="col-xs-12 col-sm-6 col-md-6 align-self-center">
                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                <h1>{cmsPart.partner_banner.title}</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="approach-module module seo-module all-section">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="pillor-hh">
                                <h2 className="green">{cmsPart.partner_content[1].title}</h2>
                            </div>
                        </div>
                    </div>
                    <div className="approach-items">
                        {cmsPart.partner_slider.map((item) => {
                            return <div className="approach-item">
                                {renderHTML(item.description)}
                                <img src={`${item.image}`} alt className="t-odd" />
                            </div>
                        })}
                    </div>
                </div>
            </section>
            <section className="achivements-pat">
                <div className="image-copy-block">
                    <div className="container">
                        <h3>{cmsPart.partner_content[0].title}</h3>
                        <div className="recent-accmp">
                            <Slider {...recent_accmp}>
                                {cmsPart.partner_accomplishments.map((item) => {
                                    return <div>
                                        <div className="row">
                                            <div className="col-md-6  p-0">
                                                <div className="miss-img">
                                                    <img src={`${item.image}`} alt />
                                                </div>
                                            </div>
                                            <div className="col-md-5 p-0 offset-md-1">
                                                <div className="miss-text">
                                                    <i className="fas fa-quote-right" />
                                                    {renderHTML(item.description)}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                })}
                            </Slider>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Partners
