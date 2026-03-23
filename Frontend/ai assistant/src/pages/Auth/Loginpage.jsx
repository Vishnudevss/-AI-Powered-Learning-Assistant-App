import React,{useState} from 'react';
import {Link,useNavigate} from "react-router-dom";
import { useAuth } from '../../context/Authcontext';
import authService from "../../services/authService";
import {BrainCircuit,Mail,Lock,ArrowRight} from "lucide-react";
import toast from 'react-hot-toast';


const Loginpage = () => {

const[email,setEmail]=useState("");
const[password,setPassword]=useState("");
const[error,setError]=useState("");
const[loading,setLoading]=useState(false);
const[focusedFileld,setFocusedField]=useState(null);

const {login}=useAuth()
const navigate=useNavigate();

const handleSubmit=async(e)=>{
  e.preventDefault()
  setError("");
  setLoading(true);
  try{
    const {token,user}=await authService.login(email,password);
    login(user,token);
    toast.success("Login successfully");
    navigate("/dashboard")

  }catch(err){
     setError(err.message||"Failed to login chechk credentials");
     toast.error(err.message||"Failed to login");
  }finally{
    setLoading(false)
  }
};

return (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
    
    {/* Card */}
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="w-14 h-14 mx-auto bg-emerald-500 rounded-xl flex items-center justify-center shadow-md">
          <BrainCircuit className="text-white" strokeWidth={2} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Welcome back
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Sign in to continue your journey
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5" autoComplete="on">
        
        {/* Email Field */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-600">
            EMAIL
          </label>
          <div className="relative">
            <div
              className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors duration-200 ${
                focusedFileld === "email"
                  ? "text-emerald-500"
                  : "text-slate-400"
              }`}
            >
              <Mail strokeWidth={2} />
            </div>
            <input
              type="email"
      
              value={email}
              autoComplete='email'
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              placeholder="your@example.com"
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-600">
            PASSWORD
          </label>
          <div className="relative">
            <div
              className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors duration-200 ${
                focusedFileld === "password"
                  ? "text-emerald-500"
                  : "text-slate-400"
              }`}
            >
              <Lock strokeWidth={2} />
            </div>
            <input
              type="password"
              value={password}
              autoComplete='password'
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
              placeholder="••••••••"
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition disabled:opacity-70 disabled:cursor-not-allowed shadow-md"
        >
          {loading ? (
            "Signing in..."
          ) : (
            <>
              Sign in
              <ArrowRight strokeWidth={2.5} />
            </>
          )}
        </button>
      </form>

      {/* Footer */}
      <div className="text-center text-sm text-slate-500">
        Don’t have an account?{" "}
        <Link
          to="/register"
          className="text-emerald-600 font-medium hover:underline"
        >
          Sign up
        </Link>
      </div>
    </div>
  </div>
);
}

export default Loginpage