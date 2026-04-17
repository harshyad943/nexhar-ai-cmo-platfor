"use client";

import { useState } from "react";
import { X, ChevronRight, ChevronLeft, Sparkles, Check } from "lucide-react";
import { toast } from "sonner";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type UserType = "Individual Creator" | "Entrepreneur" | "Company / Brand" | "Agency" | null;
type ContentStyle = "Professional & Thought-leader" | "Creator-Friendly & Trendy" | "Brand & Product Focused" | "Custom" | null;

const GOALS_OPTIONS = [
  "Personal Branding",
  "Social Media Content",
  "Automated Posting",
  "Lead Generation",
  "Video/Reels Creation",
  "Thought Leadership",
  "Growth Analytics"
];

const PLATFORM_OPTIONS = [
  "LinkedIn",
  "Instagram",
  "X (Twitter)",
  "YouTube",
  "Facebook",
  "TikTok"
];

const CONTENT_STYLES = [
  "Professional & Thought-leader",
  "Creator-Friendly & Trendy",
  "Brand & Product Focused"
];

const TEAM_SIZES = ["1–5", "6–20", "21–100", "100+"];

// Generate time slots (9 AM to 5 PM, every 30 mins)
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour <= 17; hour++) {
    for (let min of [0, 30]) {
      if (hour === 17 && min === 30) break;
      const time = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
      const period = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
      slots.push({ value: time, label: `${displayHour}:${min.toString().padStart(2, '0')} ${period}` });
    }
  }
  return slots;
};

const TIME_SLOTS = generateTimeSlots();

export default function OnboardingModal({ isOpen, onClose }: OnboardingModalProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Form data
  const [userType, setUserType] = useState<UserType>(null);
  const [goals, setGoals] = useState<string[]>([]);
  const [goalsDescription, setGoalsDescription] = useState("");
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [contentStyle, setContentStyle] = useState<ContentStyle>(null);
  const [customStyle, setCustomStyle] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");

  const totalSteps = userType === "Company / Brand" || userType === "Agency" ? 7 : 6;

  const handleGoalToggle = (goal: string) => {
    setGoals(prev => 
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const handlePlatformToggle = (platform: string) => {
    setPlatforms(prev =>
      prev.includes(platform) ? prev.filter(p => p !== platform) : [...prev, platform]
    );
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return userType !== null;
      case 2:
        return goals.length > 0 && goalsDescription.trim() !== "";
      case 3:
        return platforms.length > 0;
      case 4:
        return contentStyle !== null && (contentStyle !== "Custom" || customStyle.trim() !== "");
      case 5:
        return teamSize !== "";
      case 6:
        return fullName.trim() !== "" && email.trim() !== "" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      case 7:
        return bookingDate !== "" && bookingTime !== "";
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (canProceed()) {
      // Skip step 5 if not Company/Agency
      if (step === 4 && userType !== "Company / Brand" && userType !== "Agency") {
        setStep(6);
      } else {
        setStep(step + 1);
      }
    }
  };

  const handleBack = () => {
    // Skip step 5 if not Company/Agency
    if (step === 6 && userType !== "Company / Brand" && userType !== "Agency") {
      setStep(4);
    } else {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    if (!canProceed()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/onboarding", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userType,
          goals,
          goalsDescription,
          platforms,
          contentStyle: contentStyle === "Custom" ? customStyle : contentStyle,
          customStyle: contentStyle === "Custom" ? customStyle : null,
          teamSize: teamSize || null,
          fullName,
          email,
          companyName: companyName || null,
          bookingDate,
          bookingTime,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit onboarding");
      }

      setShowSuccess(true);
      setTimeout(() => {
        onClose();
        setShowSuccess(false);
        setStep(1);
        // Reset form
        setUserType(null);
        setGoals([]);
        setGoalsDescription("");
        setPlatforms([]);
        setContentStyle(null);
        setCustomStyle("");
        setTeamSize("");
        setFullName("");
        setEmail("");
        setCompanyName("");
        setBookingDate("");
        setBookingTime("");
      }, 3000);
    } catch (error) {
      toast.error("Failed to submit. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  // Success screen
  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
        <div className="relative glassmorphism rounded-3xl p-12 max-w-2xl w-full text-center border-2 border-purple-500/30 neon-glow">
          <div className="mb-8 inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 animate-bounce">
            <Check className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl font-bold gradient-text mb-4">Setup Complete!</h2>
          <p className="text-xl text-foreground/80 mb-2">Your AI CMO setup has begun.</p>
          <p className="text-lg text-foreground/60">Nexhar will contact you soon.</p>
          <div className="mt-8 flex justify-center gap-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                style={{
                  animation: `pulse 1.5s ease-in-out ${i * 0.2}s infinite`
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 overflow-y-auto">
      <div className="relative w-full max-w-6xl my-8">
        <div className="flex gap-6 relative">
          {/* Main Form Card */}
          <div className="flex-1 glassmorphism rounded-3xl p-8 border border-white/10 relative overflow-hidden">
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-foreground/60 hover:text-foreground transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Progress indicator */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                {[...Array(totalSteps)].map((_, i) => {
                  const stepNum = i + 1;
                  const isActive = step === stepNum;
                  const isCompleted = step > stepNum;
                  
                  return (
                    <div key={i} className="flex items-center flex-1">
                      <div className="relative">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                            isActive
                              ? "bg-gradient-to-r from-purple-500 to-blue-500 neon-glow scale-110"
                              : isCompleted
                              ? "bg-gradient-to-r from-purple-500/50 to-blue-500/50"
                              : "bg-white/5"
                          }`}
                        >
                          {isCompleted ? <Check className="w-5 h-5" /> : stepNum}
                        </div>
                      </div>
                      {i < totalSteps - 1 && (
                        <div className={`flex-1 h-1 mx-2 rounded transition-all duration-300 ${
                          isCompleted ? "bg-gradient-to-r from-purple-500 to-blue-500" : "bg-white/10"
                        }`} />
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="text-sm text-center text-foreground/60">
                Step {step} of {totalSteps}
              </p>
            </div>

            {/* Step content */}
            <div className="min-h-[400px] mb-8">
              {/* Step 1: Who are you? */}
              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-3xl font-bold gradient-text mb-2">Who are you?</h2>
                  <p className="text-foreground/60 mb-8">Select the option that best describes you</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {["Individual Creator", "Entrepreneur", "Company / Brand", "Agency"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setUserType(type as UserType)}
                        className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left hover:scale-105 ${
                          userType === type
                            ? "border-purple-500 bg-gradient-to-br from-purple-500/20 to-blue-500/20 neon-glow"
                            : "border-white/10 hover:border-purple-500/50 bg-white/5"
                        }`}
                      >
                        <div className="font-semibold text-lg">{type}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: What are your goals? */}
              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-3xl font-bold gradient-text mb-2">What are your goals?</h2>
                  <p className="text-foreground/60 mb-8">Select all that apply</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    {GOALS_OPTIONS.map((goal) => (
                      <label
                        key={goal}
                        className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                          goals.includes(goal)
                            ? "border-purple-500 bg-gradient-to-br from-purple-500/20 to-blue-500/20"
                            : "border-white/10 hover:border-purple-500/50 bg-white/5"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={goals.includes(goal)}
                          onChange={() => handleGoalToggle(goal)}
                          className="w-5 h-5 rounded border-white/20 text-purple-500 focus:ring-purple-500 mr-3"
                        />
                        <span className="font-medium">{goal}</span>
                      </label>
                    ))}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Describe your goals in short</label>
                    <textarea
                      value={goalsDescription}
                      onChange={(e) => setGoalsDescription(e.target.value)}
                      placeholder="Tell us more about what you want to achieve..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Platforms to manage */}
              {step === 3 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-3xl font-bold gradient-text mb-2">Platforms to manage</h2>
                  <p className="text-foreground/60 mb-8">Select all platforms you want to manage</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {PLATFORM_OPTIONS.map((platform) => (
                      <label
                        key={platform}
                        className={`flex items-center justify-center p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                          platforms.includes(platform)
                            ? "border-purple-500 bg-gradient-to-br from-purple-500/20 to-blue-500/20 neon-glow"
                            : "border-white/10 hover:border-purple-500/50 bg-white/5"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={platforms.includes(platform)}
                          onChange={() => handlePlatformToggle(platform)}
                          className="sr-only"
                        />
                        <span className="font-semibold text-center">{platform}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Content Style Preference */}
              {step === 4 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-3xl font-bold gradient-text mb-2">Content Style Preference</h2>
                  <p className="text-foreground/60 mb-8">Choose your preferred content style</p>
                  
                  <div className="grid grid-cols-1 gap-4 mb-6">
                    {CONTENT_STYLES.map((style) => (
                      <button
                        key={style}
                        onClick={() => setContentStyle(style as ContentStyle)}
                        className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left hover:scale-105 ${
                          contentStyle === style
                            ? "border-purple-500 bg-gradient-to-br from-purple-500/20 to-blue-500/20 neon-glow"
                            : "border-white/10 hover:border-purple-500/50 bg-white/5"
                        }`}
                      >
                        <div className="font-semibold text-lg">{style}</div>
                      </button>
                    ))}
                  </div>

                  <div>
                    <button
                      onClick={() => setContentStyle("Custom")}
                      className={`w-full p-4 rounded-xl border-2 transition-all duration-300 text-left mb-3 ${
                        contentStyle === "Custom"
                          ? "border-purple-500 bg-gradient-to-br from-purple-500/20 to-blue-500/20"
                          : "border-white/10 hover:border-purple-500/50 bg-white/5"
                      }`}
                    >
                      <span className="font-semibold">Add custom style</span>
                    </button>
                    {contentStyle === "Custom" && (
                      <input
                        type="text"
                        value={customStyle}
                        onChange={(e) => setCustomStyle(e.target.value)}
                        placeholder="Describe your custom content style..."
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
                      />
                    )}
                  </div>
                </div>
              )}

              {/* Step 5: Team Size (Conditional) */}
              {step === 5 && (userType === "Company / Brand" || userType === "Agency") && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-3xl font-bold gradient-text mb-2">Team / Company Size</h2>
                  <p className="text-foreground/60 mb-8">How large is your team?</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {TEAM_SIZES.map((size) => (
                      <button
                        key={size}
                        onClick={() => setTeamSize(size)}
                        className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 ${
                          teamSize === size
                            ? "border-purple-500 bg-gradient-to-br from-purple-500/20 to-blue-500/20 neon-glow"
                            : "border-white/10 hover:border-purple-500/50 bg-white/5"
                        }`}
                      >
                        <div className="font-semibold text-xl">{size}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 6: Personal Details */}
              {step === 6 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-3xl font-bold gradient-text mb-2">Personal Details</h2>
                  <p className="text-foreground/60 mb-8">Tell us a bit about yourself</p>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Email *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Company / Brand Name (Optional)</label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Acme Inc."
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 7: Book a Meeting */}
              {step === 7 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-3xl font-bold gradient-text mb-2">Book a Meeting</h2>
                  <p className="text-foreground/60 mb-8">Choose your preferred date and time</p>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Select Date *</label>
                      <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Select Time *</label>
                      <select
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
                      >
                        <option value="">Choose a time slot</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot.value} value={slot.value}>
                            {slot.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                      <p className="text-sm text-foreground/80">
                        <Sparkles className="inline w-4 h-4 mr-1" />
                        You'll receive an email confirmation once your meeting is booked.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                disabled={step === 1}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  step === 1
                    ? "opacity-0 pointer-events-none"
                    : "hover:bg-white/10"
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                Back
              </button>

              {step < totalSteps ? (
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className={`flex items-center gap-2 px-8 py-3 rounded-xl font-medium transition-all ${
                    canProceed()
                      ? "bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 neon-glow"
                      : "bg-white/5 opacity-50 cursor-not-allowed"
                  }`}
                >
                  Next
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!canProceed() || isSubmitting}
                  className={`flex items-center gap-2 px-8 py-3 rounded-xl font-medium transition-all ${
                    canProceed() && !isSubmitting
                      ? "bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 neon-glow"
                      : "bg-white/5 opacity-50 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? "Submitting..." : "Complete Setup"}
                  <Sparkles className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* AI Assistant Animation (Right side) */}
          <div className="hidden lg:block w-80">
            <div className="sticky top-8 glassmorphism rounded-3xl p-8 border border-white/10 h-fit">
              <div className="relative">
                <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 via-transparent to-blue-500/30 animate-pulse" />
                  <Sparkles className="w-24 h-24 text-purple-300 animate-bounce" />
                </div>
                <div className="mt-6">
                  <h3 className="text-xl font-bold gradient-text mb-3">Your AI CMO</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    {step === 1 && "Let's get to know you better. This helps us personalize your experience."}
                    {step === 2 && "Understanding your goals helps us create the perfect strategy for you."}
                    {step === 3 && "We'll manage your presence across all selected platforms seamlessly."}
                    {step === 4 && "Your content style shapes how we communicate with your audience."}
                    {step === 5 && "Team size helps us optimize collaboration and workflow features."}
                    {step === 6 && "Almost there! We need these details to set up your account."}
                    {step === 7 && "Pick a time that works for you, and we'll get you started!"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
