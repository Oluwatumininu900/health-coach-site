import { motion } from 'framer-motion';
import { usePaystackPayment } from 'react-paystack';

export default function Services({ onBookClick, user }) {
  const services = [
    { title: "Initial Consultation", duration: "1 hr", price: 100, priceDisplay: "$100" },
    { title: "Dietitian Mentoring", duration: "1 hr", price: 100, priceDisplay: "$100" },
    { title: "Online Session", duration: "1 hr", price: 100, priceDisplay: "$100" }
  ];

  // 1. THIS IS THE FIX: We create a hidden component to handle the Paystack logic
  const PaystackButton = ({ service }) => {
    const config = {
      reference: (new Date()).getTime().toString(),
      email: user?.email,
      amount: service.price * 750 * 100, // Amount in Kobo
      publicKey: 'pk_test_d283cb2aa77a5bca076a202790f8b493547c2e42',
    };

    const initializePayment = usePaystackPayment(config);

    return (
      <button 
        onClick={() => {
          initializePayment(
            (ref) => alert("Success! " + ref.reference),
            () => alert("Closed")
          );
        }}
        className="w-full md:w-auto bg-[#008060] text-white px-10 py-4 font-bold uppercase tracking-widest text-xs transition-all hover:bg-black shadow-lg"
      >
        Pay Now
      </button>
    );
  };

  return (
    <section id="services" className="py-24 bg-white px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        
        {user && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 p-4 bg-teal-50 border-l-4 border-teal-600 rounded-r-lg">
            <p className="text-teal-900 font-medium">Welcome back, <span className="font-bold">{user.name}</span>! Ready to start your session?</p>
          </motion.div>
        )}

        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16">Services</h2>

        <div className="flex flex-col border-t border-teal-600">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex flex-col md:flex-row items-start md:items-center justify-between py-10 border-b border-teal-600 gap-6"
            >
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 font-light">Professional nutritional guidance tailored for you.</p>
              </div>

              <div className="flex flex-col md:items-center w-full md:w-32 text-gray-700">
                <span className="text-sm">{service.duration}</span>
                <span className="text-lg font-bold text-teal-700">{service.priceDisplay}</span>
              </div>

              <div className="w-full md:w-auto">
                {/* 2. LOGIC: If user exists, show PaystackButton. If not, show Login button */}
                {user ? (
                  <PaystackButton service={service} />
                ) : (
                  <button 
                    onClick={onBookClick}
                    className="w-full md:w-auto bg-[#008060] text-white px-10 py-4 font-bold uppercase tracking-widest text-xs transition-all hover:bg-black shadow-lg"
                  >
                    Login to Book
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}