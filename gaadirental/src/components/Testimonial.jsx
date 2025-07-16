import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets';
import { motion} from 'motion/react'


const Testimonial = () => {
    const testimonials = [
        {
            name: "Emma Rodriguez",
            location: "Barcelona, Spain",
            image: assets.testimonial_image_1,
            testimonial: "I've rented cars from various companies, but the experience with GaadiRental was exceptional."
        },
        {
            name: "Denver",
            location: "Hyderabad, India",
            image: assets.testimonial_image_2,
            testimonial: "I've rented cars from various companies, but the experience with GaadiRental was exceptional."
        },
        {
            name: "John Smith",
            location: "New York, USA",
            image: assets.testimonial_image_2,
            testimonial: "Professional service, clean vehicles, and a smooth booking process. Highly recommended!"
        },
        // {
        //     name: "Aisha Khan",
        //     location: "Dubai, UAE",
        //     image: assets.testimonial_image_1,
        //     testimonial: "I loved the flexibility and the customer support was really helpful throughout the trip."
        // },
        // {
        //     name: "Liam O'Connor",
        //     location: "Dublin, Ireland",
        //     image: assets.testimonial_image_2,
        //     testimonial: "Great experience! Easy pick-up and drop-off. Will definitely rent again."
        // },
        // {
        //     name: "Haruto Tanaka",
        //     location: "Osaka, Japan",
        //     image: assets.testimonial_image_2,
        //     testimonial: "Booking a car while traveling in Europe was hassle-free thanks to GaadiRental."
        // },
        // {
        //     name: "Sophia Müller",
        //     location: "Berlin, Germany",
        //     image: assets.testimonial_image_1,
        //     testimonial: "Affordable rates, reliable cars, and excellent customer service. Loved it!"
        // },
        // {
        //     name: "Carlos Mendes",
        //     location: "Lisbon, Portugal",
        //     image: assets.testimonial_image_1,
        //     testimonial: "Smooth online booking and great support. GaadiRental made my vacation stress-free."
        // }
        
    ];

  return (
    <div className="py-28 px-6 md:px-24 xl:px-44">

            <Title title="what Our Customers Say" subTitle="Discover why discerning travelers choose stayVenture for their luxury accommodations around the world."/>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-18">
                {testimonials.map((testimonial, index) => (
                    <motion.div
                    initial={{opacity:0, y:40}}
                    whileInView={{opacity:1, y:0}}
                    transition={{duration:0.6, delay:index * 0.2, ease: 'easeOut'}}
                    viewport={{once:true, amount: 0.3}}
                    
                    key={index} className="bg-white p-6 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-500">
                        <div className="flex items-center gap-3">
                            <img className="w-12 h-12 rounded-full" src={testimonial.image} alt={testimonial.name} />
                            <div>
                                <p className="text-xl">{testimonial.name}</p>
                                <p className="text-gray-500">{testimonial.location}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 mt-4">
                            {Array(5).fill(0).map((_, index) => (
                                <img key={index} src={assets.star_icon} alt="star-icon" />
                            ))}
                        </div>
                        <p className="text-gray-500 max-w-90 mt-4 font-light">"{testimonial.testimonial}"</p>
                    </motion.div>
                ))}
            </div>
        </div>
  )
}

export default Testimonial