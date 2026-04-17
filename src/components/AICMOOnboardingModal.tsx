"use client";

import { useState } from "react";
import { X, Sparkles, Check, Home } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface AICMOOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ROLE_TYPES = ["Individual Creator", "Entrepreneur", "Company", "Agency"];
const SOCIAL_PLATFORMS = ["Instagram", "LinkedIn", "YouTube", "X", "Other"];
const SOCIAL_PRESENCE_OPTIONS = ["Starting Out", "Growing", "Well-Established"];
const AUDIENCE_SIZE_OPTIONS = ["0-1K", "1K-10K", "10K-50K", "50K+"];
const GROWTH_GOALS_OPTIONS = [
  "Increase Engagement",
  "Brand Awareness",
  "Sales",
  "Personal Branding",
  "Thought Leadership",
  "Community Building"
];

export default function AICMOOnboardingModal({ isOpen, onClose }: AICMOOnboardingModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [roleType, setRoleType] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [socialPlatforms, setSocialPlatforms] = useState<string[]>([]);
  const [socialPresence, setSocialPresence] = useState("");
  const [audienceSize, setAudienceSize] = useState("");
  const [contentStyle, setContentStyle] = useState("");
  const [growthGoals, setGrowthGoals] = useState<string[]>([]);
  const [engagementPriorities, setEngagementPriorities] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  const handlePlatformToggle = (platform: string) => {
    setSocialPlatforms(prev =>
      prev.includes(platform) ? prev.filter(p => p !== platform) : [...prev, platform]
    );
  };

  const handleGoalToggle = (goal: string) => {
    setGrowthGoals(prev =>
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const isEmailValid = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const canSubmit = () => {
    return (
      fullName.trim() !== "" &&
      email.trim() !== "" &&
      isEmailValid(email) &&
      roleType !== "" &&
      socialPlatforms.length > 0 &&
      socialPresence !== "" &&
      audienceSize !== "" &&
      contentStyle.trim() !== "" &&
      growthGoals.length > 0 &&
      engagementPriorities.trim() !== ""
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          roleType,
          companyName: companyName.trim() || null,
          socialPlatforms,
          socialPresence,
          audienceSize,
          contentStyle: contentStyle.trim(),
          growthGoals,
          engagementPriorities: engagementPriorities.trim(),
          websiteUrl: websiteUrl.trim() || null,
          additionalRequirements: additionalRequirements.trim() || null,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit");
      }

      setShowSuccess(true);
      
      // Redirect after 2 seconds
      setTimeout(() => {
        const calendlyUrl = 'https://calendly.com/nexharcompany/new-meeting';
        const isInIframe = window.self !== window.top;
        
        if (isInIframe) {
          window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: calendlyUrl } }, "*");
        } else {
          window.open(calendlyUrl, '_blank', 'noopener,noreferrer');
        }

        // Reset and close
        resetForm();
        onClose();
        setShowSuccess(false);
      }, 2000);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to submit. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setRoleType("");
    setCompanyName("");
    setSocialPlatforms([]);
    setSocialPresence("");
    setAudienceSize("");
    setContentStyle("");
    setGrowthGoals([]);
    setEngagementPriorities("");
    setWebsiteUrl("");
    setAdditionalRequirements("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  // Success screen
  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative rounded-3xl p-12 max-w-2xl w-full text-center"
          style={{
            background: '#000000',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 0 60px rgba(255, 255, 255, 0.3)',
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mb-8 inline-flex items-center justify-center w-24 h-24 rounded-full bg-white"
          >
            <Check className="w-12 h-12 text-black" />
          </motion.div>
          <h2 className="text-4xl font-bold mb-4" style={{ color: '#FFFFFF' }}>✅ Thank you!</h2>
          <p className="text-2xl mb-2" style={{ color: '#FFFFFF' }}>Your AI CMO is being activated…</p>
          <p className="text-lg" style={{ color: '#BFBFBF' }}>Redirecting you to schedule a call...</p>
        </motion.div>
      </div>
    );
  }

  const showCompanyField = roleType === "Entrepreneur" || roleType === "Company" || roleType === "Agency";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl my-8 rounded-3xl p-8 md:p-12"
          style={{
            background: '#000000',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 0 40px rgba(255, 255, 255, 0.2)',
          }}
        >
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Home button */}
          <button
            onClick={handleClose}
            className="absolute top-6 left-6 flex items-center gap-2 px-3 py-2 text-white/60 hover:text-white glassmorphism rounded-xl border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105 z-10"
          >
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">Home</span>
          </button>

          {/* Header */}
          <div className="mb-8 text-center">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#FFFFFF', fontFamily: "'Space Grotesk', sans-serif" }}>
              Tell us how Nexhar can accelerate your growth
            </h2>
            <p style={{ color: '#BFBFBF' }}>Fill out the form below and we'll get your <span className="font-bold" style={{ color: '#FFFFFF' }}>AI CMO</span> ready</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 1. Personal Details */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2" style={{ color: '#FFFFFF' }}>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-black text-sm font-bold">1</span>
                Personal Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF',
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* 2. Brand/Business Details */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2" style={{ color: '#FFFFFF' }}>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-black text-sm font-bold">2</span>
                Brand/Business Details
              </h3>
              
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                  Role Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={roleType}
                  onChange={(e) => setRoleType(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#FFFFFF',
                  }}
                >
                  <option value="">Select your role</option>
                  {ROLE_TYPES.map(role => (
                    <option key={role} value={role} style={{ background: '#000000' }}>{role}</option>
                  ))}
                </select>
              </div>

              {showCompanyField && (
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                    Company / Brand Name
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Acme Inc."
                    className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF',
                    }}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                  Social Platforms Needed <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {SOCIAL_PLATFORMS.map(platform => (
                    <label
                      key={platform}
                      className="flex items-center gap-2 px-4 py-3 rounded-xl cursor-pointer transition-all"
                      style={{
                        background: socialPlatforms.includes(platform) ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                        border: `1px solid ${socialPlatforms.includes(platform) ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={socialPlatforms.includes(platform)}
                        onChange={() => handlePlatformToggle(platform)}
                        className="w-4 h-4"
                      />
                      <span style={{ color: '#FFFFFF', fontSize: '14px' }}>{platform}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                    Current Social Media Presence <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={socialPresence}
                    onChange={(e) => setSocialPresence(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF',
                    }}
                  >
                    <option value="">Select presence level</option>
                    {SOCIAL_PRESENCE_OPTIONS.map(option => (
                      <option key={option} value={option} style={{ background: '#000000' }}>{option}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                    Current Audience Size <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={audienceSize}
                    onChange={(e) => setAudienceSize(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF',
                    }}
                  >
                    <option value="">Select audience size</option>
                    {AUDIENCE_SIZE_OPTIONS.map(option => (
                      <option key={option} value={option} style={{ background: '#000000' }}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* 3. Content & Marketing Strategy */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2" style={{ color: '#FFFFFF' }}>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-black text-sm font-bold">3</span>
                Content & Marketing Strategy
              </h3>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                  Content Style Preference <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={contentStyle}
                  onChange={(e) => setContentStyle(e.target.value)}
                  placeholder="e.g., educational, lifestyle, tech, cinematic"
                  required
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#FFFFFF',
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                  Growth Goals <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {GROWTH_GOALS_OPTIONS.map(goal => (
                    <label
                      key={goal}
                      className="flex items-center gap-2 px-4 py-3 rounded-xl cursor-pointer transition-all"
                      style={{
                        background: growthGoals.includes(goal) ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                        border: `1px solid ${growthGoals.includes(goal) ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={growthGoals.includes(goal)}
                        onChange={() => handleGoalToggle(goal)}
                        className="w-4 h-4"
                      />
                      <span style={{ color: '#FFFFFF', fontSize: '14px' }}>{goal}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                  Engagement Priorities <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={engagementPriorities}
                  onChange={(e) => setEngagementPriorities(e.target.value)}
                  placeholder="e.g., comments, reach, conversions"
                  required
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#FFFFFF',
                  }}
                />
              </div>
            </div>

            {/* 4. Additional Details */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2" style={{ color: '#FFFFFF' }}>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-black text-sm font-bold">4</span>
                Additional Details
              </h3>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                  Website or Portfolio URL
                </label>
                <input
                  type="url"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="https://yourwebsite.com"
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#FFFFFF',
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#FFFFFF' }}>
                  Additional Requirements
                </label>
                <textarea
                  value={additionalRequirements}
                  onChange={(e) => setAdditionalRequirements(e.target.value)}
                  placeholder="Tell us anything else that can help us serve you better..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all resize-none"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#FFFFFF',
                  }}
                />
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={!canSubmit() || isSubmitting}
              whileHover={canSubmit() && !isSubmitting ? { scale: 1.02 } : {}}
              whileTap={canSubmit() && !isSubmitting ? { scale: 0.98 } : {}}
              className="w-full py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2"
              style={{
                background: canSubmit() && !isSubmitting ? '#FFFFFF' : 'rgba(255, 255, 255, 0.1)',
                color: canSubmit() && !isSubmitting ? '#000000' : '#666666',
                cursor: canSubmit() && !isSubmitting ? 'pointer' : 'not-allowed',
                boxShadow: canSubmit() && !isSubmitting ? '0 0 30px rgba(255, 255, 255, 0.3)' : 'none',
              }}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Submit & Book Strategy Call
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}