import React from 'react';
import Bannar from '../Bannar/Bannar';
import Service from '../services/Service';
import CompunyLogo from '../Company/CompunyLogo';
import FeatureSection from '../Feature/FeatureSection';
import MerchantBanner from '../Feature/MerchantBanner';
import FAQSection from '../Feature/FAQSection';
import Customer from '../customer/Customer';

const Home = () => {
    return (
        <div>
            <Bannar></Bannar>
            <Service></Service>
            <CompunyLogo></CompunyLogo>
            <FeatureSection></FeatureSection>
            <Customer></Customer>
            <MerchantBanner></MerchantBanner>
            <FAQSection></FAQSection>
        </div>
    );
};

export default Home;