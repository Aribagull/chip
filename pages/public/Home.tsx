
import AnalyticsSection from "@/components/layout/HomeComponent/AnalyticsSection";
import GetStartedSection from "@/components/layout/HomeComponent/GetStartedSection";
import HeroSection from "@/components/layout/HomeComponent/HeroSection";
import LogoRow from "@/components/layout/HomeComponent/LogoRow";
import TestimonialSlider from "@/components/layout/HomeComponent/Testimonial";
import WhyChoose from "@/components/layout/HomeComponent/WhyChoose";
import WorkSection from "@/components/layout/HomeComponent/WorkSection";

export default function Home() {
  return (
    <div className="bg-black">
     <HeroSection/>
      <LogoRow/>
      <WhyChoose/>
      <WorkSection/>
      <AnalyticsSection/>
      <TestimonialSlider/>
      <GetStartedSection/>
      
    </div>
  );
}


// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Thermometer, Wrench, ShoppingCart, Activity } from 'lucide-react';
// import Button from '../../components/ui/Button';
// import Card from '../../components/ui/Card';
// import { ServiceCardProps } from '../../types';

// const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon: Icon }) => (
//   <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-primary">
//     <div className="flex flex-col items-center text-center">
//       <div className="bg-blue-50 p-4 rounded-full mb-4">
//         <Icon className="h-8 w-8 text-primary" />
//       </div>
//       <h3 className="text-xl font-bold mb-2 text-gray-900">{title}</h3>
//       <p className="text-gray-600">{description}</p>
//     </div>
//   </Card>
// );

// const Home: React.FC = () => {
//   const services = [
//     {
//       title: 'Temperature Monitoring',
//       description: '24/7 real-time monitoring of your refrigeration units with instant alerts.',
//       icon: Thermometer,
//     },
//     {
//       title: 'Preventive Maintenance',
//       description: 'Scheduled maintenance to keep your systems running efficiently and prevent breakdowns.',
//       icon: Activity,
//     },
//     {
//       title: 'Commercial Sales',
//       description: 'Top-of-the-line commercial refrigeration equipment sales and installation.',
//       icon: ShoppingCart,
//     },
//     {
//       title: 'Expert Repair',
//       description: 'Fast, reliable repair services for all major brands and models.',
//       icon: Wrench,
//     },
//   ];

//   return (
//     <div className="flex flex-col min-h-screen">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20 lg:py-32">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
//             Professional Refrigeration Solutions
//           </h1>
//           <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10">
//             Keep your cool with our advanced monitoring systems, expert maintenance, and 24/7 support.
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <Link to="/new-customer">
//               <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100 w-full sm:w-auto font-bold">
//                 New Customer
//               </Button>
//             </Link>
//             <Link to="/existing-customer">
//               <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 w-full sm:w-auto font-bold">
//                 Existing Customer
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Services Section */}
//       <section id="services" className="py-20 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Services</h2>
//             <p className="mt-4 text-xl text-gray-600">Comprehensive cooling solutions for your business</p>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {services.map((service, index) => (
//               <ServiceCard key={index} {...service} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="bg-gray-900 rounded-2xl shadow-xl overflow-hidden">
//             <div className="px-6 py-12 md:p-12 text-center">
//               <h2 className="text-3xl font-bold text-white mb-4">Ready to upgrade your system?</h2>
//               <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
//                 Join hundreds of satisfied businesses who trust A Cooler Solutions for their refrigeration needs.
//               </p>
//               <Link to="/new-customer">
//                 <Button size="lg" className="bg-primary hover:bg-blue-700">
//                   Get Started Today
//                 </Button>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;