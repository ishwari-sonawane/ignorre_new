import { useState, useEffect, useRef } from 'react'
import { Link } from "react-router-dom";
import './App.css'
import home from "./assets/home.jpg"
import { FiGlobe,  FiLayers, FiMail, FiSliders } from 'react-icons/fi';
import { GoArrowRight } from "react-icons/go";
import { IoGiftOutline } from "react-icons/io5";
import { motion } from 'framer-motion';
import { useNavigate } from "react-router-dom";
import { TiArrowRight } from "react-icons/ti";
import { FiZap, FiShield, FiUsers, FiTrendingUp } from 'react-icons/fi';
// import h1 from './assets/h1.jpg'
// import h2 from './assets/h2.jpg'
// import h3 from './assets/h3.jpg'
// import h4 from './assets/h4.jpg'
// import h5 from './assets/h5.jpg'
// import h6 from './assets/h6.jpg'


function Home() {
//   const [count, setCount] = useState(0)

const texts = ["Domain", "Search", ".com"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const [query, setQuery] = useState("");
const [status, setStatus] = useState("idle");
const [results, setResults] = useState([]);
const [placeholder, setPlaceholder] = useState(
  "Register a domain name to start"
);
const resultsRef = useRef(null);


// use this exact search logic

useEffect(() => {
  if (!query.trim()) {
    setStatus("idle");
    setResults([]);
    return;
  }

  const timer = setTimeout(() => {
    setStatus("checking");

    const extensions = [
      ".com",
      ".net",
      ".org",
      ".io",

    ];

    const fakeResults = extensions.map((ext) => ({
      domain: `${query}${ext}`,
      status: Math.random() > 0.5 ? "available" : "taken",
    }));

    setResults(fakeResults);
    setStatus("done");
  }, 500);

  return () => clearTimeout(timer);
}, [query]);

 const services = [
      { icon: FiGlobe, title: "Domain Registration", path: "/", description: "Search, register, renew, and manage domains with complete control from one dashboard.", buttonText: "Explore Domain Registration" },
      { icon: FiLayers, title: "DNS Management", path: "/dns", description: "Configure DNS records instantly with fast propagation and advanced routing options.", buttonText: "Explore DNS Management" },
      { icon: FiMail, title: "Email Management", path: "/email", description: "Professional email solutions with spam protection and business-grade reliability.", buttonText: "Explore Email Management" },
   ];

const cardVariants = {
  initial: {
    y: 0,
    borderColor: "#E7DDCF",
    boxShadow: "0px 8px 20px rgba(0,0,0,0.04)",
  },

  hover: {
    y: -10,
    borderColor: "#AD9779",
    boxShadow: `
      10px 10px 18px rgba(0,0,0,0.05),
      22px 22px 45px rgba(0,0,0,0.10),
      38px 38px 70px rgba(0,0,0,0.08)
    `,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const iconVariants = {
  initial: {
    backgroundColor: "#F7F4F1",
    scale: 1,
  },
  hover: {
    backgroundColor: "#AD9779",
    scale: 1.08,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};

const iconColorVariants = {
  initial: {
    color: "#AD9779",
  },
  hover: {
    color: "#ffffff",
    transition: {
      duration: 0.25,
    },
  },
};

   const ServiceCard = ({ icon: Icon, title, description, status, buttonText, path }) => {
  const navigate = useNavigate(); // ✅ FIX

   return (
 <motion.div
  variants={cardVariants}
  initial="initial"
  whileHover="hover"
  animate="initial"
  className="bg-white border p-8 flex flex-col h-full cursor-pointer"
>
  <motion.div
    variants={iconVariants}
    className="w-12 h-12 rounded-full flex items-center justify-center mb-6"
  >
    <motion.div variants={iconColorVariants}>
      <Icon size={24} />
    </motion.div>
  </motion.div>

  <motion.h3
  variants={{
    initial: { x: 0 },
    hover: {
      x: 4,
      transition: { duration: 0.3 },
    },
  }}
  className="text-xl font-semibold text-zinc-950 mb-3"
>
  {title}
</motion.h3>

  <p className="text-zinc-500 text-sm leading-relaxed mb-8 flex-grow">
    {description}
  </p>

  {status === "Coming Soon" ? (
    <div className="text-zinc-500 font-medium py-2 px-4 bg-black/5 rounded-lg w-fit text-sm">
      Coming Soon
    </div>
  ) : (
    <button
      onClick={() => path && navigate(path)}
      className="text-zinc-950 text-sm font-medium border border-black/35 py-2 px-4 rounded-lg hover:bg-black/5 transition-all"
    >
      {buttonText}
    </button>
  )}
</motion.div>
  );
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const features = [
    {
      title: "Instant Domain Control",
      metric: "1-click",
      metricLabel: "DOMAIN ACTIONS",
      description: "Search, register, transfer, and manage all your domains from one powerful dashboard. Update DNS, renewals, and ownership settings instantly — without complexity.",
      icon: <FiZap className="text-[#AD9779]" />,
      iconBg: "bg-[#F7F4F1]",
    },
    {
      title: "Enterprise-Grade Security",
      metric: "99.9%",
      metricLabel: "SECURE UPTIME",
      description: "Keep your websites protected with SSL automation, AI threat detection, firewall monitoring, and secure backups — ensuring maximum uptime and trust for your business.",
      icon: <FiShield className="text-[#AD9779]" />,
      iconBg: "bg-[#F7F4F1]",
    },
  ];

  return (
    <>
<div className="relative h-screen overflow-hidden flex items-center justify-center">

  {/* Blurred Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center blur-xs scale-110"
    style={{
      backgroundImage: `url(${home})`,
    }}
  ></div>

  {/* Dark Transparent Overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* Content */}
  <section className="relative z-10 w-full min-h-[95vh] flex items-center justify-center py-12">
    <div className="text-center max-w-4xl w-full px-4 sm:px-6">

      {/* Your existing content starts here */}
      <h1 className="text-[32px] sm:text-[42px] md:text-[52px] lg:text-[72px] font-extrabold leading-tight text-white text-center">
        Get Started Your{" "}
        <span className="bg-[#AD9779] text-transparent bg-clip-text transition-all duration-500">
          {texts[index]}
        </span>
      </h1>

    {/* SEARCH BAR */}

    <div className="mt-8 flex justify-center">
      <div className="w-full max-w-4xl flex flex-col items-center">

        {/* SEARCH BOX */}
        <div className="w-full max-w-2xl flex flex-col sm:flex-row bg-white rounded-2xl shadow-md overflow-hidden z-10 relative">
          <input
            type="text"
            value={query}
            onChange={(e) =>
              setQuery(
                e.target.value
                  .replace(/\..*$/, "")
                  .toLowerCase()
                  .trim()
              )
            }
            placeholder="Register a domain name to start"
            className="flex-1 px-6 py-5 text-sm outline-none min-w-0"
          />

          <button
            onClick={() => navigate('/advanced-search')}
            className="bg-white text-zinc-700 px-5 py-5 text-sm font-medium whitespace-nowrap border-x border-zinc-200 hover:bg-zinc-50 hover:border-zinc-400 cursor-pointer transition-all duration-200 flex items-center gap-2"
          >
            <FiSliders className="text-zinc-400 shrink-0" size={16} />
            Advanced
          </button>

          <button className="bg-[#AD9779] text-white px-10 py-5 text-sm font-semibold whitespace-nowrap">
            Search
          </button>
        </div>

        {/* RESULT BOX */}
        {status !== "idle" && (
          <div className="w-full max-w-2xl mt-6">
            <div className="bg-white rounded-2xl border border-zinc-200 shadow-md overflow-hidden">

              {status === "checking" && (
                <div className="px-6 py-4 text-sm text-zinc-500">
                  Checking domain availability...
                </div>
              )}

              {status === "done" &&
                results.map((item) => (
                  <div
                    key={item.domain}
                    className="flex flex-col sm:flex-row sm:justify-between sm:items-center px-6 py-5 border-b border-zinc-200 last:border-b-0 gap-2 min-h-[70px]"
                  >
                    {/* domain name */}
                    <span className="text-zinc-600 font-medium break-all text-left">
                      {item.domain}
                    </span>

                    {/* status */}
                    <span
                      className={`font-semibold whitespace-nowrap sm:ml-4 text-left sm:text-right ${
                        item.status === "available"
                          ? "text-green-600"
                          : item.status === "taken"
                          ? "text-red-500"
                          : "text-zinc-400"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}

      </div>
    </div>

    {/* <div className="mt-8 flex justify-center">
      <main className="pt-20 pb-32 px-4 flex justify-center">
         Drop in the Search Component
         <Search />
       </main>
    </div> */}


    {/* Subtext */}
    <p className="mt-6 text-white text-sm md:text-base">
      Instant domain search and availability check.
      <br />
      Secure your brand name in seconds.
    </p>

    {/* Buttons */}
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
      <Link to="/pricing">
        <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-medium">
        Get started for free <GoArrowRight size={16} />
      </button>
      </Link>

       <Link to="/product">
      <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-medium">
        <IoGiftOutline size={16} /> Explore
      </button>
      </Link>
    </div>

    {/* Avatars */}
    {/* <div className="mt-10 flex justify-center">
      <div className="flex -space-x-3 flex-wrap justify-center">
        <img src={h1} className="w-10 h-10 rounded-full border-2 border-white" />
        <img src={h2} className="w-10 h-10 rounded-full border-2 border-white" />
        <img src={h3} className="w-10 h-10 rounded-full border-2 border-white" />
        <img src={h4} className="w-10 h-10 rounded-full border-2 border-white" />
        <img src={h5} className="w-10 h-10 rounded-full border-2 border-white" />
        <img src={h6} className="w-10 h-10 rounded-full border-2 border-white" />
      </div>
    </div> */}

    {/* Stars */}
    <div className="mt-4 flex justify-center text-yellow-400 text-lg">
      ★★★★★
    </div>

    {/* Footer Text */}
    <p className="mt-2 text-[white] text-sm">
      Trusted by thousands of enterprises
    </p>

  </div>
</section>
</div>


  <div className="bg-[#FAF9F6] w-full flex flex-col items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
  
    <header className="pt-24 pb-16 px-6 text-center">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-[#AD9779] font-semibold text-sm tracking-wider uppercase mb-6 block  px-6 ">
        Products
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}

              className="text-4xl md:text-6xl font-bold text-[#10172C] mb-6">
              Everything You Need in <span className='bg-[#AD9779] text-transparent bg-clip-text transition-all duration-500'>One Platform</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-2xl mx-auto text-zinc-500 text-lg "  
            >
              ignore.com provides domains, hosting, servers, and subscription management — all accessible from one unified dashboard.
            </motion.p>
          </header>
                <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </div>
      </section>
     <Link to="/product">
      <button className="-mt-5 mb-10 sm:mb-15 bg-[#AD9779] text-white font-medium py-3 px-8 rounded-full transition-all transform hover:scale-105 flex items-center gap-3">
          Know More <TiArrowRight className='text-[30px]'/>
        </button>
        </Link> 

  </div>

    <div className="bg-[#FAF9F6] w-full flex flex-col items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
         
        <span className="text-[#AD9779] text-sm font-semibold tracking-wide uppercase abc ">
          Features
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mt-8 mb-6 tracking-tight text-[#10172C] abc leading-tight text-center">
    Everything You Need to Power Your<br /> <span className="bg-[#AD9779] text-transparent bg-clip-text transition-all duration-500">Online Business</span>
        </h2>
        <p className="text-zinc-500 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-20">
          Ignorre.com brings domains, hosting, servers, and subscriptions together in one intelligent platform — built for speed, security, and effortless scaling.
        </p>

 <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl w-full abc "
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ scale: 1.02, boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)", borderColor: 'rgb(173, 151, 121)' }}
                  className="bg-white border border-[#dfd6ca]  p-8 transition-colors duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-8">
                      <div className={`p-3 rounded-lg ${feature.iconBg} text-2xl`}>
                        {feature.icon}
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-zinc-950 ">{feature.metric}</div>
                        <div className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase abc">
                          {feature.metricLabel}
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-xl text-zinc-950 font-bold mb-4 abc">
                      {feature.title}
                    </h3>
                    <p className="text-zinc-500 text-sm leading-relaxed abc">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
             <Link to="/features"> 
             <button className=" mt-15 bg-[#AD9779] text-white font-medium py-3 px-8 rounded-full transition-all transform hover:scale-105 flex items-center gap-3">
          Explore More <TiArrowRight className='text-[30px]'/>
        </button>
        </Link> 

      </div>
    </>
  )
}

export default Home;