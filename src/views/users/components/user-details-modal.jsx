"use client";

import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  User, 
  Briefcase, 
  Info, 
  BadgeCheck, 
  Clock, 
  X 
} from "lucide-react";

export function UserDetailsModal({ user, open, onOpenChange }) {
  if (!user) return null;

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/60 border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-slate-200/80 shadow-sm flex-shrink-0 group-hover:scale-105 group-hover:border-indigo-200 transition-all duration-300">
        <Icon size={18} className="text-indigo-500 group-hover:text-indigo-600 transition-colors" />
      </div>
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</span>
        <span className="text-sm font-semibold text-slate-800 truncate">{value || "N/A"}</span>
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="sm:max-w-2xl max-h-[90vh] overflow-y-auto p-0 border-none bg-white rounded-3xl shadow-2xl overflow-hidden"
        showCloseButton={false}
      >
        {/* Header/Cover Area with Modern Mesh-like Deep Indigo Gradient and Soft Glow Deco */}
        <div style={{ 
          height: '140px', 
          background: 'linear-gradient(135deg, #1e1b4b 0%, #282870 50%, #3730a3 100%)', 
          position: 'relative'
        }}>
          {/* Neon Glowing Spheres in Background (Clipped inside this nested layer) */}
          <div style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            overflow: 'hidden', 
            pointerEvents: 'none' 
          }}>
            <div style={{ 
              position: 'absolute', 
              top: '-50px', 
              right: '-50px', 
              width: '180px', 
              height: '180px', 
              borderRadius: '50%', 
              background: 'radial-gradient(circle, rgba(129,140,248,0.3) 0%, rgba(129,140,248,0) 70%)', 
              filter: 'blur(15px)' 
            }} />
            <div style={{ 
              position: 'absolute', 
              bottom: '-40px', 
              left: '20%', 
              width: '120px', 
              height: '120px', 
              borderRadius: '50%', 
              background: 'radial-gradient(circle, rgba(244,63,94,0.15) 0%, rgba(244,63,94,0) 70%)', 
              filter: 'blur(12px)' 
            }} />
          </div>

          {/* Premium Glassmorphic Close Button */}
          <button
            onClick={() => onOpenChange(false)}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-all p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-xs flex items-center justify-center z-20 shadow-md active:scale-95"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>

          {/* Overlapping Profile Info Container */}
          <div style={{ position: 'absolute', bottom: '-45px', left: '24px', display: 'flex', alignItems: 'flex-end', gap: '18px', zIndex: 10 }}>
            {/* White Ringed Avatar Square/Squircle */}
            <div style={{ 
              width: '108px', 
              height: '108px', 
              borderRadius: '24px', 
              border: '4px solid white', 
              overflow: 'hidden', 
              backgroundColor: '#F3F4F6', 
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
              flexShrink: 0
            }}>
              {user.profile_photo ? (
                <img src={user.profile_photo} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E5E7EB' }}>
                  <User size={48} color="#9CA3AF" />
                </div>
              )}
            </div>

            {/* Profile Info Text & Badges */}
            <div style={{ marginBottom: '18px' }}>
              <h2 style={{ 
                fontSize: '26px', 
                fontWeight: '800', 
                color: '#ffffff', 
                margin: 0, 
                letterSpacing: '-0.02em', 
                textShadow: '0 2px 4px rgba(0,0,0,0.15)'
              }}>
                {user.name}
              </h2>
              
              <div className="flex items-center gap-2 mt-2">
                {/* Role Badge */}
                <span className="px-3 py-0.5 rounded-full text-xs font-semibold tracking-wide border border-indigo-200 bg-indigo-50/95 text-indigo-700 shadow-sm backdrop-blur-xs capitalize">
                  {user.current_mode || "User"}
                </span>

                {/* Status Badge */}
                {user.status && (
                  <span className={`px-3 py-0.5 rounded-full text-xs font-semibold tracking-wide border flex items-center gap-1.5 shadow-sm backdrop-blur-xs transition-all duration-300 ${
                    user.status === 'Active' 
                      ? 'border-emerald-200 bg-emerald-50/95 text-emerald-700' 
                      : 'border-rose-200 bg-rose-50/95 text-rose-700'
                  }`}>
                    {user.status === 'Active' && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                    )}
                    {user.status}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Main Content */}
        <div style={{ padding: '65px 24px 24px 24px' }}>
          {/* Responsively Grid Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DetailItem icon={Mail} label="Email Address" value={user.email} />
            <DetailItem icon={Phone} label="Contact Number" value={user.contact || user.phone} />
            <DetailItem icon={User} label="Gender" value={user.gender} />
            <DetailItem icon={Calendar} label="Date of Birth" value={formatDate(user.dob)} />
            <DetailItem icon={Briefcase} label="Experience Level" value={user.experience_level} />
            <DetailItem icon={BadgeCheck} label="Director Status" value={user.director_status} />
            <DetailItem icon={MapPin} label="Address" value={user.address} />
            <DetailItem icon={Clock} label="Joined Date" value={formatDate(user.created_at)} />
          </div>

          {/* Beautiful Biography Section */}
          {user.bio && (
            <div className="mt-6 border-t border-slate-100 pt-6">
              <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <Info size={16} className="text-indigo-500" /> Biography
              </h3>
              <div className="relative p-5 rounded-2xl bg-slate-50/70 border border-slate-100 text-sm text-slate-600 leading-relaxed shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                {/* Decorative Quotation Mark */}
                <div className="absolute top-4 right-4 text-indigo-500/10 pointer-events-none">
                  <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="relative z-10 italic font-medium text-slate-600/90 leading-relaxed">{user.bio}</p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
