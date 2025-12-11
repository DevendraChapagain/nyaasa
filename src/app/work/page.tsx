// "use client";
// import Image from "next/image";


// const Services = [
//   { id: 1, text: "Branding" },
//   { id: 2, text: "Design" },
//   { id: 3, text: "Marketing" },
//   { id: 4, text: "Development" },
// ];

// const stages = [
//   {
//     title: "Sa Re Ga Ma Pa Li’l Champs Nepal",
//     desc: `Solutions designed for startups and emerging businesses looking to validate ideas quickly and cost-effectively.`,
//     extra:
//       "More than 40% of our clients on this stage get initial investment for MVPs",
//     image: "/logos/bg.jpg",
//     work: ["End-to-End Digital Production", "Social Media Strategy"],
//   },
//   {
//     title: "Valley Xpress",
//     desc: "We managed the client's entire social media presence, encompassing strategic planning, creative design, and content execution. Our work involved developing the overarching social media strategy, designing all proprietary graphics, and managing the daily posting calendar to ensure consistent brand representation and growth.Complete digital rebrand, website revamp, and marketing campaigns that boosted engagement by 40%.",
//     extra: "",
//     image: "/logos/bg.jpg",
//     work: ["Comprehensive Social Media Management"],
//   },
//   {
//     title: "Miss Universe Nepal",
//     desc: "Crafting visually compelling, user-friendly products and services that engage your audience and drive results.",
//     extra:
//       "Our designs follow UX/UI best practices to ensure intuitive experiences.",
//     image: "/logos/bg.jpg",
//     work: ["Digital & Social Media Strategy and Execution"],
//   },
//   {
//     title: "Miss Vibhaa 2025",
//     desc: "We handled the stage's visual and on-screen elements. This specialty project involved designing and implementing all display animations and screen graphics—from converting static assets into dynamic visual experiences to managing the final display output shown on the stage screens during the event.",
//     extra:
//       "Helps businesses scale efficiently while improving conversion and retention rates.",
//     image: "/logos/bg.jpg",
//     work: ["Stage Display Animation and Motion Graphics"],
//   },
// ];

// const Page = () => {
//   return (
//     <section className="relative w-full flex flex-col items-center text-center">
//       {/* Page Banner */}
//       <div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] mb-12">
//         <Image
//           src="/logos/page-header-bg.jpg"
//           alt="Our Projects Banner"
//           fill
//           className="object-cover brightness-75"
//         />

//         {/* Overlay Heading Section */}
//         <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
//           <div className="w-full max-w-[1280px] shadow-lg rounded-[12px] px-8 py-6">
//             <h2 className="text-white text-[40px] sm:text-[50px] md:text-[70px] font-medium leading-[50px] sm:leading-[60px] md:leading-[80px] tracking-[-0.04em]">
//               Our Innovative <span className="text-[#0F73D7]">Projects</span>
//             </h2>

//             <div className="mb-4 text-gray-400 text-sm sm:text-base flex flex-wrap items-center gap-2 justify-center mt-6">
//               <a href="#" className="hover:text-white">
//                 Home
//               </a>
//               <span>/</span>
//               <a href="/projects" className="text-white hover:text-blue">
//                 Projects
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>


// <section className="relative w-full overflow-hidden py-4 mt-[28px]">
//   {[0, 1].map((rowIndex) => (
//     <div key={rowIndex} className="overflow-hidden relative">
//       <div
//         className={`flex animate-scroll gap-[12px] sm:gap-[16px] w-max ${
//           rowIndex === 1
//             ? "animate-scroll-reverse mt-[12px] sm:mt-[16px]"
//             : ""
//         }`}
//       >
//         {/* Repeat services to create infinite scroll */}
//         {[...Services, ...Services].map((service, index) => (
//           <div
//             key={index}
//             className="flex items-center justify-center h-[100px] sm:h-[140px] w-[200px] sm:w-[308px] border-[1.2px] sm:border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px] text-gray-200 font-medium text-center"
//           >
//             {service.text}
//           </div>
//         ))}
//       </div>
//     </div>
//   ))}

//   {/* Smooth infinite scroll animations */}
//   <style jsx>{`
//     @keyframes scroll {
//       0% {
//         transform: translateX(0);
//       }
//       100% {
//         transform: translateX(-50%);
//       }
//     }
//     @keyframes scroll-reverse {
//       0% {
//         transform: translateX(-50%);
//       }
//       100% {
//         transform: translateX(0);
//       }
//     }
//     .animate-scroll {
//       animation: scroll 25s linear infinite;
//     }
//     .animate-scroll-reverse {
//       animation: scroll-reverse 25s linear infinite;
//     }
//   `}</style>
// </section>























//       {/* Projects Grid inside centered container */}
//       <div className="max-w-[1280px] w-full grid grid-cols-1 md:grid-cols-2 gap-8 px-4 mb-20">
//         {stages.map((stage, index) => (
//           <div
//             key={index}
//             className="relative rounded-xl overflow-hidden bg-white/2 backdrop-blur-md border border-white/5 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
//           >
//             {/* Image */}
//             <div className="relative w-full h-[280px] sm:h-[320px] md:h-[360px] lg:h-[400px]">
//               <Image
//                 src={stage.image}
//                 alt={stage.title}
//                 fill
//                 className="object-cover rounded-t-xl group-hover:scale-105 transition-transform duration-500"
//               />
//             </div>

//             {/* Content */}
//             <div className="p-6 pt-12 text-left">
//               {/* Title + Work badges */}
//               <div className="flex justify-between items-center flex-wrap mb-3">
//                 <h3 className="text-2xl font-medium text-white">
//                   {stage.title}
//                 </h3>

//                 <div className="flex flex-wrap gap-2 mt-2 md:mt-0">
//                   {stage.work.map((type, i) => (
//                     <span
//                       key={i}
//                       className="border-gray-50 border-opacity-2 text-gray text-sm font-medium px-3 py-1 rounded-full backdrop-blur-sm"
//                     >
//                       {type}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Description removed as requested */}
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Page;
