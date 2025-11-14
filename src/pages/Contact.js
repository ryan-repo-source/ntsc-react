import React, { useEffect, useState } from 'react'
import { Context } from '../context/context';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import menu from '../json/translate.json';

function Contact() {

    const { cmsContact, getcontactData, language, API_BASE_URL } = Context();

    useEffect(() => {
        getcontactData();
    }, [language]);

    const [formData, setFormData] = useState({
        first_name: '',
        name: '',
        phone: '',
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
            setFormData({ first_name: '', name: '', phone: '', message: '' });
        } catch (error) {
            setStatus({ success: false, message: 'Failed to send message. Please try again.' });
        }
    };

    if (cmsContact === null) {
        return <Loader />
    }

    return (
        <div>
            <section className="inn-banner con-ban" style={{ backgroundImage: `url(${cmsContact.contact_banner.image_2})` }}>
                <div className="container">
                    <div className="row">
                        <div className="col-xs-12 col-sm-6 col-md-6 align-self-center">
                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                <h1>{cmsContact.contact_banner.title}</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="contact-main-sec">
                <div className="container">
                    <div className="contact-wrap">
                        <div className="row">
                            <div className="col-lg-8 col-12">
                                <div className="row">
                                    <div className="col-lg-12 wow fadeInLeft">
                                        <h4>{menu.contact_info.get_in_touch[language]}</h4>
                                    </div>
                                </div>
                                <div className="contact-form  wow bounceIn">
                                    <div className="row">
                                        <form onSubmit={handleSubmit}>
                                            <div className="row">
                                                <div className="col-md-6 col-sm-6">
                                                    <div className="name form-group">
                                                        <input type="text" className="form-control" name="first_name" placeholder="Your First Name" value={formData.first_name}
                                                            onChange={handleChange} required />
                                                        <i className="fas fa-user" aria-hidden="true" />
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6">
                                                    <div className="name form-group">
                                                        <input type="text" className="form-control" name="name" placeholder="Your Last Name" value={formData.name}
                                                            onChange={handleChange} required />
                                                        <i className="fas fa-user" aria-hidden="true" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-12 col-sm-12">
                                                <div className="details form-group">
                                                    <input type="number" className="form-control" name="phone" placeholder="Your Phone" value={formData.phone}
                                                        onChange={handleChange} required />
                                                    <i className="fas fa-phone" />
                                                </div>
                                            </div>
                                            <div className="col-md-12 col-sm-12">
                                                <div className="detailss form-group">
                                                    <textarea rows={8} name="message" className="form-control" placeholder="Message" value={formData.message}
                                                        onChange={handleChange} />
                                                    <i className="fas fa-envelope" />
                                                </div>
                                            </div>
                                            <div className="col-md-12 col-sm-12">
                                                <button type="submit" className="btn1 sub-btn"> {menu.btn.submit_now[language]}   <span className="design-line" /></button>
                                            </div>
                                        </form>
                                        {status.message && (
                                            <p className={status.success ? 'success-message' : 'error-message'}>
                                                {status.message}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-12">
                                <div className="col-lg-12 wow fadeInRight">
                                    <h4>{menu.contact_info.info[language]}</h4>
                                </div>
                                <div className="contact-side-bar">
                                    <div className="contact-info wow bounceInRight" data-wow-duration="1s">
                                        <div className="col-md-3">
                                            <div className="cicle-icon">
                                                <i className="fas fa-map-marker-alt" aria-hidden="true" />
                                            </div>
                                        </div>
                                        <div className="col-md-9">
                                            <div className="contact_text">
                                                <h2>{menu.contact_info.address[language]}:</h2>
                                                <p>{cmsContact.contact_info.address}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="contact-info wow bounceInRight" data-wow-duration="1.5s">
                                        <div className="col-md-3">
                                            <div className="cicle-icon">
                                                <i className="fas fa-phone" />
                                            </div>
                                        </div>
                                        <div className="col-md-9">
                                            <div className="contact_text">
                                                <Link to={`tel:${cmsContact.contact_info.contact}`}><h2>{menu.contact_info.call_us[language]}</h2></Link>
                                                <p><Link to={`tel:${cmsContact.contact_info.contact}`}>{cmsContact.contact_info.contact}</Link></p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="contact-info wow bounceInRight" data-wow-duration="2s">
                                        <div className="col-md-3">
                                            <div className="cicle-icon">
                                                <i className="fas fa-envelope" aria-hidden="true" />
                                            </div>
                                        </div>
                                        <div className="col-md-9">
                                            <div className="contact_text">
                                                <h2>{menu.contact_info.email[language]}</h2>
                                                <p><Link to={`mailto:${cmsContact.contact_info.primary_email}`} className="email-text">{cmsContact.contact_info.primary_email}</Link>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="map-cnt">
                            <iframe src={cmsContact.contact_info.live_location} width={600} height={450} style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact
