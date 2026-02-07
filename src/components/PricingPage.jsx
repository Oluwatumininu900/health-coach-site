import { motion } from 'framer-motion';

const plans = [
  {
    title: "Get the Basics",
    price: "80",
    validity: "Valid for one month",
    features: ["4 sessions", "20 recipes", "Full meal prep plan"],
    // ADDED YOUR LINK HERE
    link: "https://paystack.shop/pay/7dxb4q-kfx" 
  },
  {
    title: "Become a Meal Prep",
    price: "120",
    validity: "Valid for one month",
    features: ["4 sessions", "4 cooking lessons", "40 recipes", "Full meal prep plan"],
    bestValue: true,
    link: "https://paystack.shop/pay/7dxb4q-kfx" // Update this when you make a 120 plan link
  },
  {
    title: "Balance it All",
    price: "150",
    validity: "Valid for 2 months",
    features: ["4 sessions", "4 shopping sessions", "4 cooking lessons", "60 recipes", "Full meal prep plan"],
    link: "https://paystack.shop/pay/7dxb4q-kfx" // Update this when you make a 150 plan link
  }
];

export default function PricingPage() {
  
  const handlePayment = (url) => {
    // This opens the Paystack link in a new tab
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#F3EBF4]">
      
      {/* SECTION 1: HEADER */}
      <section className="pt-24 pb-16 text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Nourish Your Body, Feel Amazing</h1>
        <p className="text-xl text-gray-800 font-medium italic tracking-wide">Choose the plan that fits your goals</p>
      </section>

      {/* SECTION 2: THE CARDS */}
      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white shadow-lg flex flex-col relative border border-gray-200 rounded-sm"
            >
              {plan.bestValue && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#008060] text-white px-6 py-1 text-[10px] font-bold uppercase tracking-[0.2em] z-10">
                  Best Value
                </div>
              )}
              
              <div className="p-12 text-center border-b border-gray-100">
                <h3 className="text-2xl font-bold mb-8 text-gray-900">{plan.title}</h3>
                <div className="flex justify-center items-start text-gray-950">
                  <span className="text-2xl mt-4 font-semibold mr-1">$</span>
                  <span className="text-8xl font-medium tracking-tighter">{plan.price}</span>
                </div>
                <p className="text-sm text-gray-600 mt-6 font-medium italic">{plan.validity}</p>
              </div>

              <div className="p-10 flex-grow text-center">
                {/* UPDATED BUTTON TO TRIGGER PAYMENT */}
                <button 
                  onClick={() => handlePayment(plan.link)}
                  className="w-full bg-[#008060] text-white py-4 font-bold hover:bg-[#006b50] transition-all uppercase text-xs tracking-widest cursor-pointer shadow-md active:scale-95"
                >
                  Select Plan
                </button>
                
                {/* TRUST SIGNAL: SECURED BY PAYSTACK */}
                <p className="text-[10px] text-gray-400 mt-2 mb-8 uppercase tracking-widest flex items-center justify-center gap-1">
                  🔒 Secured by Paystack
                </p>

                <ul className="space-y-6 text-gray-800 font-medium text-base">
                  {plan.features.map((f, i) => (
                    <li key={i} className="border-b border-gray-50 pb-2 last:border-0">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}