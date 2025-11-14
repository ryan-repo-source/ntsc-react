import React, { useEffect } from 'react'
import { Context } from '../context/context';
import Loader from '../components/Loader';

function Privacy() {

    const { cmsPrivacy, renderHTML, getprivacyData, language } = Context();

    useEffect(() => {
        getprivacyData();
    }, [language]);

    if (cmsPrivacy === null) {
        return <Loader />
    }

    return (
        <div>
            <section className="inn-banner abt-banner" style={{ backgroundImage: `url(${cmsPrivacy.privacy_banner.image_2})` }}>
                <div className="container">
                    <div className="row">
                        <div className="col-xs-12 col-sm-6 col-md-6 align-self-center">
                            <div className="banner_text wow fadeInLeft" data-wow-duration="2s">
                                <h1>{cmsPrivacy.privacy_banner.title}</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {renderHTML(cmsPrivacy.privacy_content[0].description)}
        </div >
    )
}

export default Privacy
