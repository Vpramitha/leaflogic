"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { getImagePrefix } from "@/utils/utils";

const Work = () => {
  const ref = useRef(null);
  const inView = useInView(ref);

  const TopAnimation = {
    initial: { y: "-100%", opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: "-100%", opacity: 0 },
    transition: { duration: 0.6, delay: 0.4 },
  };

  const bottomAnimation = {
    initial: { y: "100%", opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 },
    transition: { duration: 0.6, delay: 0.4 },
  };

  const services = [
    {
      icon: "/images/icons/dollar-coin-50.png",
      text: "Affordable Pricing",
    },
    {
      icon: "/images/icons/delivery-time-50.png",
      text: "On-Time Delivery",
    },
    {
      icon: "/images/icons/icons8-code-50.png",
      text: "Clean & Secure Code",
    },
    {
      icon: "/images/icons/icons8-modern-technologies-50.png",
      text: "Modern Technologies",
    },
    {
      icon: "/images/icons/icons8-client-50.png",
      text: "Client-Focused Approach",
    },
    {
      icon: "/images/icons/icons8-support-50.png",
      text: "Post-Launch Support",
    },  
  ];

  return (
    <section className="md:pt-20 pb-20" id="work">
      <div className="container mx-auto lg:max-w-screen-xl px-0">
        <div ref={ref} className="grid grid-cols-12 items-center">
          <motion.div
            {...bottomAnimation}
            className="lg:col-span-7 col-span-12"
          >
            <p className="sm:text-28 text-18 text-white mb-5">
              Why Work With <span className="text-primary">us ?</span>
            </p>
            <h2 className="sm:text-40 text-30 text-white lg:w-full md:w-70% font-medium">
              We focus on practical, reliable, and scalable solutions. Our approach combines clean development, modern technologies, and strong communication to ensure your project succeeds.
            </h2>
            <div className="grid md:grid-cols-2 gap-7 mt-11">
              {services.map((service, index) => (
                <div key={index} className="flex items-center gap-5">
                  <div className="px-5 py-5 bg-light_grey bg-opacity-30 rounded-full">
                    <Image
                      src= {`${getImagePrefix()}${service.icon}`}
                      alt={`${service.text} icon`}
                      width={40}
                      height={40}
                    />
                  </div>
                  <p className="text-24 text-muted">{service.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div {...TopAnimation} className="lg:col-span-5 col-span-12">
            <div className="2xl:-mr-40 mt-9 flex justify-center">
              <Image
                src= {`${getImagePrefix()}images/work/service.png`}
                alt="image"
                width={600}
                height={425}
                className="lg:w-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Work;
