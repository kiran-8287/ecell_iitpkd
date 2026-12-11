import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import hackathon from '../../assets/events/hackathon.webp';
import ideathon from '../../assets/events/ideathon.webp';
import productLaunch from '../../assets/events/product-launch-challenge.webp';
import startTank from '../../assets/events/start-tank.webp';
import './Carousel.css';
const Carousel = () => {
  return (
     <div id="carousel-container">
        <Swiper
      // install Swiper modules
      modules={[Navigation, Pagination, Scrollbar, A11y,Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true }}
      onSwiper={(swiper) => console.log(swiper)}
      // onSlideChange={() => console.log('slide change')}
      autoplay={{
        delay:1500,
        disableOnInteraction:false,
        pauseOnMouseEnter:true
      }}
      loop={true}
    >
      <SwiperSlide >
                <img id='carouselImg' src={startTank} alt="" />
                <div className="car-desc">
                   <h1>Start Tank</h1> 
                    <p>A live startup pitching event where participants present ideas to investors and the audience. Each audience member gets virtual currency to bid on ideas they like. The idea with the highest audience investment wins a prize. If that idea later launches and its share value crosses a set threshold, early audience backers receive proportional shares.</p>
                </div>
      </SwiperSlide>
      <SwiperSlide >
                <img id='carouselImg' src={ideathon} alt="" />

                <div className="car-desc">
                    <h1>Ideathon</h1>
                    <p>Following up on a problem statement teams will have 24 hours to thrive and come up with a proper scratch to product plan and also how the
company might sustain in the market. Teams simulate running the startup, making real-time business decisions.</p>
                </div>
      </SwiperSlide>
      <SwiperSlide >
                <img id='carouselImg' src={hackathon} alt="" />
        
        <div className="car-desc">
                    <h1>Hackathon</h1>
                    <p>Teams will work on building prototypes and MVPs of innovative solutions.</p>
        </div>
      </SwiperSlide>
      <SwiperSlide >
                <img id='carouselImg' src={productLaunch} alt="" />

                <div className="car-desc read-more">
                    {/* <h1></h1> */}
                    <p>For all the events check out Events page.</p>
                </div>
      </SwiperSlide>
      ...
    </Swiper>
     </div>
    
  )
}

export default Carousel
