import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import banaerimg1 from '../../../assets/banner/banner1.png'
import banaerimg2 from '../../../assets/banner/banner2.png'
import banaerimg3 from '../../../assets/banner/banner3.png'
import { Carousel } from 'react-responsive-carousel';


const Bannar = () => {
    return (
        <Carousel autoPlay= {true} infiniteLoop ={true} showThumbs= {false} >
            <div>
                <img src={banaerimg1} />
            </div>
            <div>
                <img src={banaerimg2} />
            </div>
            <div>
                <img src={banaerimg3} />
            </div>
        </Carousel>
    );
};

export default Bannar;