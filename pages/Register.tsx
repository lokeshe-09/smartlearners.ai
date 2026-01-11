import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, ArrowRight, Loader2, Sparkles, CheckCircle } from 'lucide-react';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Delay for animation before showing alert and redirecting
      setTimeout(() => {
        alert(`Registration Successful! Welcome to the cohort, ${formData.name}. We will contact you shortly.`);
        navigate('/');
      }, 1500);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center relative overflow-hidden bg-[#FAFAFA]">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-[10%] left-[10%] w-96 h-96 bg-brand-200/30 rounded-full blur-[100px] animate-blob"></div>
          <div className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-purple-200/30 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
      </div>

      <div className="w-full max-w-lg mx-4 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm border border-slate-100 mb-6 animate-fade-in-up">
                <Sparkles className="w-6 h-6 text-brand-500" />
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-4 font-display tracking-tight animate-fade-in-up [animation-delay:100ms]">
                Secure Your Spot
            </h1>
            <p className="text-slate-500 text-lg animate-fade-in-up [animation-delay:200ms]">
                Join the elite cohort of AI Engineers. <br/>Limited seats available for the upcoming batch.
            </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 md:p-10 shadow-2xl shadow-slate-200/50 border border-white animate-fade-in-up [animation-delay:300ms] min-h-[500px] flex flex-col justify-center">
            {isSuccess ? (
                <div className="flex flex-col items-center justify-center animate-fade-in text-center">
                    <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6 relative">
                         <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-25"></div>
                         <CheckCircle className="w-12 h-12 text-green-500 animate-pulse" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-3">You're In!</h2>
                    <p className="text-slate-500 text-lg max-w-xs mx-auto mb-2">
                        Thanks for registering, {formData.name}.
                    </p>
                    <p className="text-brand-600 font-medium text-sm animate-pulse">
                        Redirecting you to dashboard...
                    </p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Name Field */}
                    <div className="space-y-2 group">
                        <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                            </div>
                            <input 
                                type="text" 
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium"
                                placeholder="Enter your full name"
                            />
                        </div>
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2 group">
                        <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                            </div>
                            <input 
                                type="email" 
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium"
                                placeholder="Enter your email address"
                            />
                        </div>
                    </div>

                    {/* Phone Field */}
                    <div className="space-y-2 group">
                        <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Phone className="h-5 w-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                            </div>
                            <input 
                                type="tel" 
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium"
                                placeholder="Enter your phone number"
                            />
                        </div>
                    </div>

                    <div className="pt-4">
                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full group relative flex items-center justify-center py-4 px-6 border border-transparent rounded-xl text-white font-bold text-lg bg-slate-900 hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-all duration-300 shadow-lg hover:shadow-brand-500/25 hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                                    Processing...
                                </>
                            ) : (
                                <>
                                    Complete Registration
                                    <ArrowRight className="ml-2 -mr-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </>
                            )}
                        </button>
                        <p className="text-center text-xs text-slate-400 mt-4">
                            By registering, you agree to our Terms & Conditions.
                        </p>
                    </div>

                </form>
            )}
        </div>
      </div>
    </div>
  );
};

export default Register;