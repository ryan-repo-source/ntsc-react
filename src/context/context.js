import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AppContext = createContext();

const AppProvider = ({ children }) => {
    const renderHTML = (escapedHTML) => React.createElement("div", { dangerouslySetInnerHTML: { __html: escapedHTML } });
    const API_BASE_URL = `${window.location.origin}/api/` || "https://demo-customlinks.com/ntsc_dev/api/";
    const IMAGES_BASE_URL = `${window.location.origin}/` || "https://demo-customlinks.com/ntsc_dev/";
    const [language, setLanguage] = useState('en');
    const [cmsHome, setcmsHome] = useState(null);
    const [cmsAbout, setcmsAbout] = useState(null);
    const [cmsServ, setcmsServ] = useState(null);
    const [cmsPart, setcmsPart] = useState(null);
    const [cmsCommercial, setcmsCommercial] = useState(null);
    const [cmsGellery, setcmsGellery] = useState(null);
    const [cmsContact, setcmsContact] = useState(null);
    const [cmsPrivacy, setcmsPrivacy] = useState(null);
    const [cmsDarb, setcmsDarb] = useState(null);

    const [loading, setLoading] = useState(true);

    const getHomeData = async () => {
        try {
            setLoading(true);
            const home_banner = await axios.get(`${API_BASE_URL}banner/home?lang=${language}`);
            const home_content = await axios.get(`${API_BASE_URL}content/home?lang=${language}`);
            const home_serv = await axios.get(`${API_BASE_URL}service/home?lang=${language}`);
            const home_leader = await axios.get(`${API_BASE_URL}leader/home?lang=${language}`);
            setcmsHome({
                home_banner: home_banner.data.data,
                home_content: home_content.data.data,
                home_serv: home_serv.data.data,
                home_leader: home_leader.data.data,
            });
            setLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error.message);
        }
    };

    const getAboutData = async () => {
        try {
            setLoading(true);
            const about_banner = await axios.get(`${API_BASE_URL}banner/about?lang=${language}`);
            const about_content = await axios.get(`${API_BASE_URL}content/about?lang=${language}`);
            const about_leader = await axios.get(`${API_BASE_URL}leader/about?lang=${language}`);
            const about_portfolio = await axios.get(`${API_BASE_URL}portfolio?lang=${language}`);
            const about_abgmarket = await axios.get(`${API_BASE_URL}abgmarket?lang=${language}`);
            const about_companies = await axios.get(`${API_BASE_URL}companies?lang=${language}`);
            const about_histories = await axios.get(`${API_BASE_URL}histories?lang=${language}`);
            setcmsAbout({
                about_banner: about_banner.data.data,
                about_content: about_content.data.data,
                about_leader: about_leader.data.data,
                about_portfolio: about_portfolio.data.data,
                about_abgmarket: about_abgmarket.data.data,
                about_companies: about_companies.data.data,
                about_histories: about_histories.data.data
            });
            setLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error.message);
        }
    }

    const getServData = async () => {
        try {
            setLoading(true);
            const service_banner = await axios.get(`${API_BASE_URL}banner/service?lang=${language}`);
            const service_content = await axios.get(`${API_BASE_URL}content/service?lang=${language}`);
            const service_first = await axios.get(`${API_BASE_URL}service/services/first?lang=${language}`);
            const service_second = await axios.get(`${API_BASE_URL}service/services/second?lang=${language}`);
            setcmsServ({
                service_banner: service_banner.data.data,
                service_content: service_content.data.data,
                service_first: service_first.data.data,
                service_second: service_second.data.data,
            });
            setLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error.message);
        }
    }

    const getPartnerData = async () => {
        try {
            setLoading(true);
            const partner_banner = await axios.get(`${API_BASE_URL}banner/partners?lang=${language}`);
            const partner_content = await axios.get(`${API_BASE_URL}content/partners?lang=${language}`);
            const partner_slider = await axios.get(`${API_BASE_URL}partners?lang=${language}`);
            const partner_accomplishments = await axios.get(`${API_BASE_URL}accomplishments?lang=${language}`);
            setcmsPart({
                partner_banner: partner_banner.data.data,
                partner_content: partner_content.data.data,
                partner_slider: partner_slider.data.data,
                partner_accomplishments: partner_accomplishments.data.data,
            })
            setLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error.message);
        }
    }

    const getcommercialData = async () => {
        try {
            setLoading(true);
            const commercial_sliders = await axios.get(`${API_BASE_URL}commercial/sliders?lang=${language}`);
            const commercial_vehicle = await axios.get(`${API_BASE_URL}vehicles?lang=${language}`);
            const vehicle_detail = await axios.get(`${API_BASE_URL}content/vehicles-detail?lang=${language}`);
            const vehicle_content = await axios.get(`${API_BASE_URL}content/vehicles?lang=${language}`);
            setcmsCommercial({
                commercial_sliders: commercial_sliders.data.data,
                commercial_vehicle: commercial_vehicle.data.data,
                vehicle_detail: vehicle_detail.data.data,
                vehicle_content: vehicle_content.data.data,
            })
            setLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error.message);
        }
    }

    const getgelleryData = async () => {
        try {
            setLoading(true);
            const gallery_slider = await axios.get(`${API_BASE_URL}galleries?lang=${language}`);
            setcmsGellery({
                gallery_slider: gallery_slider.data.data,
            })
            setLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error.message);
        }
    }

    const getcontactData = async () => {
        try {
            setLoading(true);
            const contact_banner = await axios.get(`${API_BASE_URL}banner/contact?lang=${language}`);
            const contact_info = await axios.get(`${API_BASE_URL}getallsettings?lang=${language}`);
            setcmsContact({
                contact_banner: contact_banner.data.data,
                contact_info: contact_info.data.data,
            })
            setLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error.message);
        }
    }

    const getprivacyData = async () => {
        try {
            setLoading(true);
            const privacy_content = await axios.get(`${API_BASE_URL}content/privacy?lang=${language}`);
            const privacy_banner = await axios.get(`${API_BASE_URL}banner/privacy?lang=${language}`);
            setcmsPrivacy({
                privacy_content: privacy_content.data.data,
                privacy_banner: privacy_banner.data.data,
            })
            setLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error.message);
        }
    }

    const getdarbData = async () => {
        try {
            setLoading(true);
            const darb_banner = await axios.get(`${API_BASE_URL}banner/darb?lang=${language}`);
            const darb_content = await axios.get(`${API_BASE_URL}content/darb?lang=${language}`);
            const darb_fleets = await axios.get(`${API_BASE_URL}fleets?lang=${language}`);
            const darb_mobiles = await axios.get(`${API_BASE_URL}mobiles?lang=${language}`);
            setcmsDarb({
                darb_banner: darb_banner.data.data,
                darb_content: darb_content.data.data,
                darb_fleets: darb_fleets.data.data,
                darb_mobiles: darb_mobiles.data.data,
            })
            setLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error.message);
        }
    }

    const ChangeLan = () => {
        setLanguage((prevLanguage) => (prevLanguage === 'en' ? 'ar' : 'en'));
        document.getElementsByTagName('html')[0].setAttribute('lang', language === 'en' ? 'ar' : 'en');
    };

    return (
        <AppContext.Provider
            value={{ language, ChangeLan, loading, cmsHome, cmsAbout, cmsServ, renderHTML, getAboutData, getServData, getHomeData, getPartnerData, cmsPart, getcommercialData, cmsCommercial, getgelleryData, cmsGellery, getcontactData, cmsContact, getprivacyData, cmsPrivacy, getdarbData, cmsDarb, API_BASE_URL, IMAGES_BASE_URL }}>
            {children}
        </AppContext.Provider>
    );
};

const Context = () => {
    return useContext(AppContext);
};

export { AppProvider, AppContext, Context };
