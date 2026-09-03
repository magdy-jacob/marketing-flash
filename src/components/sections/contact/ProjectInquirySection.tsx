"use client";

import { useState, useRef } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { ContactContentData, Locale } from "@/data/types";
import { useGsap } from "@/hooks/useGsap";
import { useEffect } from "react";
import { trackFormStart, trackFormStep, trackFormAbandon, trackLead } from "@/lib/analytics";
import { submitContactForm } from "@/app/actions/contact";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ProjectInquirySectionProps {
  content: ContactContentData["inquiry"];
  lang: Locale;
  whatsappLink: string;
}

export const ProjectInquirySection = ({ content, lang, whatsappLink }: ProjectInquirySectionProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const isRtl = lang === "ar";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    goals: [] as string[],
    goalDetails: "",
    primaryServices: [] as string[],
    supportingServices: [] as string[],
    website: "",
    social: "",
    industry: "",
    description: "",
    timeline: "",
    budget: "",
    contactMethod: "",
    notes: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#project-inquire") {
      setTimeout(() => {
        const el = document.getElementById("project-inquire");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
        // Clear hash after starting the scroll
        setTimeout(() => {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }, 500);
      }, 300); // Give layout/GSAP time to initialize
    }
  }, []);

  useGsap((gsap) => {
    if (!formRef.current) return;
    
    // Animate form steps on change
    const elements = formRef.current.querySelectorAll(".step-content");
    gsap.fromTo(
      elements,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", clearProps: "all" }
    );
  }, [currentStep, isSubmitted]);

  // Track Form Abandonment
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (currentStep > 0 && !isSubmitted) {
        trackFormAbandon(currentStep, lang);
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      // Track on component unmount (client-side navigation)
      if (currentStep > 0 && !isSubmitted) {
        // Debounce or just fire it; strict mode will fire this in dev, but it's internal analytics
        trackFormAbandon(currentStep, lang);
      }
    };
  }, [currentStep, isSubmitted, lang]);

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    if (step === 0) {
      if (!formData.name.trim()) newErrors.name = content.validation.required;
      if (!formData.email.trim()) {
        newErrors.email = content.validation.required;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = content.validation.invalidEmail;
      }
      if (!formData.phone.trim()) newErrors.phone = content.validation.required;
      if (!formData.company.trim()) newErrors.company = content.validation.required;
    } else if (step === 1) {
      if (formData.goals.length === 0) newErrors.goals = content.validation.selectOneOption;
    } else if (step === 2) {
      if (formData.primaryServices.length === 0 && formData.supportingServices.length === 0) {
        newErrors.services = content.validation.selectOneOption;
      }
    } else if (step === 3) {
      if (!formData.industry.trim()) newErrors.industry = content.validation.required;
      if (!formData.description.trim()) newErrors.description = content.validation.required;
    } else if (step === 4) {
      if (!formData.timeline) newErrors.timeline = content.validation.required;
    } else if (step === 5) {
      if (!formData.contactMethod) newErrors.contactMethod = content.validation.required;
    }

    if (Object.keys(newErrors).length > 0) {
      isValid = false;
      setErrors(newErrors);
    } else {
      setErrors({});
    }

    return isValid;
  };

  const handleNext = async () => {
    if (validateStep(currentStep)) {
      if (currentStep === 0) {
        trackFormStart(lang);
      }

      if (currentStep < 5) {
        const nextStep = currentStep + 1;
        trackFormStep(nextStep, content.stepsTitles[nextStep], lang);

        setCurrentStep(nextStep);
        window.scrollTo({
          top: formRef.current?.offsetTop ? formRef.current.offsetTop - 100 : 0,
          behavior: 'smooth'
        });
      } else {
        if (!isSubmitted && !isSubmitting) {
          setIsSubmitting(true);
          try {
            // Track in analytics
            trackLead({
              industry: formData.industry,
              timeline: formData.timeline,
              budget: formData.budget,
              primary_services: formData.primaryServices,
              contact_method: formData.contactMethod
            }, lang);

            // Submit to Supabase
            const url = typeof window !== "undefined" ? window.location.href : "";
            await submitContactForm(formData, lang, url);

            setIsSubmitted(true);
          } catch (e) {
            console.error("Form submission failed:", e);
            // Optionally show error to user, or proceed to success screen anyway
            setIsSubmitted(true);
          } finally {
            setIsSubmitting(false);
          }
        }
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      setErrors({});
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const toggleArrayItem = (arrayName: 'goals' | 'primaryServices' | 'supportingServices', item: string) => {
    setFormData((prev) => {
      const arr = prev[arrayName];
      const newArr = arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];
      return { ...prev, [arrayName]: newArr };
    });
    if (errors.goals && arrayName === 'goals') setErrors((prev) => ({ ...prev, goals: "" }));
    if (errors.services && (arrayName === 'primaryServices' || arrayName === 'supportingServices')) {
      setErrors((prev) => ({ ...prev, services: "" }));
    }
  };

  const renderError = (field: string) => {
    if (!errors[field]) return null;
    return <span className="text-red-500 text-sm mt-1 block">{errors[field]}</span>;
  };

  const inputClass = "w-full bg-white border border-gray-200 text-brand-black px-4 py-3 rounded-[4px] focus:outline-none focus:border-brand-orange transition-colors duration-200 placeholder-gray-400 font-medium";

  return (
    <Section id="project-inquire" className="py-20 lg:py-32 bg-soft-gray w-full" noContainer>
      <Container>
        <div ref={formRef} className="max-w-6xl mx-auto">
          {isSubmitted ? (
            <div className="bg-white rounded-2xl p-10 lg:p-20 text-center max-w-3xl mx-auto shadow-sm border border-gray-dark step-content">
              <h3 className="text-4xl lg:text-5xl font-black text-brand-orange mb-6">{content.success.title}</h3>
              <p className="text-lg lg:text-xl text-brand-gray mb-12">{content.success.message}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <MagneticButton className="cta-btn inline-block cursor-none">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-orange text-white font-bold py-4 px-8 rounded-[4px] w-full border-1 solid border-brand-orange sm:w-auto hover:border-brand-black hover:bg-brand-orange-light hover:text-brand-black transition-all duration-300"
                  >
                  {content.success.ctaPrimary}
                </a>
                  </MagneticButton>
              </div>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
              
              {/* Sidebar Progress */}
              <div className="w-full lg:w-1/4 lg:sticky lg:top-32 hidden lg:flex flex-col gap-6">
                {content.stepsTitles.map((title, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
                      currentStep === idx 
                        ? "bg-brand-orange text-white" 
                        : currentStep > idx 
                          ? "bg-brand-black text-white"
                          : "bg-gray-dark text-gray-500"
                    }`}>
                      {currentStep > idx ? "✓" : `0${idx + 1}`}
                    </div>
                    <span className={`font-bold transition-colors duration-300 ${
                      currentStep === idx 
                        ? "text-brand-orange text-lg" 
                        : currentStep > idx 
                          ? "text-brand-black"
                          : "text-gray-500"
                    }`}>
                      {title}
                    </span>
                  </div>
                ))}
              </div>

              {/* Mobile Progress */}
              <div className="w-full lg:hidden mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-brand-orange text-sm">
                    {`0${currentStep + 1} / 06`}
                  </span>
                  <span className="font-bold text-brand-black text-sm">
                    {content.stepsTitles[currentStep]}
                  </span>
                </div>
                <div className="w-full h-1 bg-gray-dark rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-orange transition-all duration-500 ease-out"
                    style={{ width: `${((currentStep + 1) / 6) * 100}%` }}
                  />
                </div>
              </div>

              {/* Main Form Area */}
              <div className="w-full lg:w-3/4 bg-white rounded-2xl p-6 sm:p-10 lg:p-16 shadow-sm border border-gray-dark min-h-[500px] flex flex-col justify-between overflow-hidden">
                
                <div className="step-content">
                  {/* Step 1 */}
                  {currentStep === 0 && (
                    <div className="flex flex-col gap-8">
                      <h3 className="text-3xl lg:text-4xl font-black text-brand-black mb-4">{content.step1.title}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label className="font-semibold text-brand-black text-sm">{content.step1.nameLabel}</label>
                          <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder={content.step1.namePlaceholder} className={inputClass} />
                          {renderError("name")}
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-semibold text-brand-black text-sm">{content.step1.emailLabel}</label>
                          <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder={content.step1.emailPlaceholder} className={inputClass} dir="ltr" />
                          {renderError("email")}
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-semibold text-brand-black text-sm">{content.step1.phoneLabel}</label>
                          <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder={content.step1.phonePlaceholder} className={inputClass} dir="ltr" />
                          {renderError("phone")}
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-semibold text-brand-black text-sm">{content.step1.companyLabel}</label>
                          <input type="text" name="company" value={formData.company} onChange={handleInputChange} placeholder={content.step1.companyPlaceholder} className={inputClass} />
                          {renderError("company")}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2 */}
                  {currentStep === 1 && (
                    <div className="flex flex-col gap-8">
                      <h3 className="text-3xl lg:text-4xl font-black text-brand-black mb-4">{content.step2.title}</h3>
                      <div className="flex flex-wrap gap-3">
                        {content.step2.goals.map((goal, i) => (
                          <button
                            key={i}
                            onClick={() => toggleArrayItem("goals", goal)}
                            className={`px-5 py-3 rounded-full border font-medium text-sm transition-all duration-200 ${
                              formData.goals.includes(goal)
                                ? "bg-brand-orange text-white border-brand-orange"
                                : "bg-white text-brand-black border-gray-dark hover:border-brand-orange"
                            }`}
                          >
                            {goal}
                          </button>
                        ))}
                      </div>
                      {renderError("goals")}
                      
                      <div className="flex flex-col gap-2 mt-4">
                        <label className="font-semibold text-brand-black text-sm">{content.step2.detailsLabel}</label>
                        <textarea 
                          name="goalDetails" 
                          value={formData.goalDetails} 
                          onChange={handleInputChange} 
                          placeholder={content.step2.detailsPlaceholder} 
                          className={`${inputClass} min-h-[120px] resize-y`}
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 3 */}
                  {currentStep === 2 && (
                    <div className="flex flex-col gap-8">
                      <h3 className="text-3xl lg:text-4xl font-black text-brand-black mb-4">{content.step3.title}</h3>
                      
                      <div className="flex flex-wrap gap-3">
                        {content.step3.primaryServices.map((service, i) => (
                          <button
                            key={`primary-${i}`}
                            onClick={() => toggleArrayItem("primaryServices", service)}
                            className={`px-5 py-3 rounded-[4px] border font-bold text-sm transition-all duration-200 ${
                              formData.primaryServices.includes(service)
                                ? "bg-brand-orange text-white border-brand-orange"
                                : "bg-white text-brand-black border-gray-dark hover:border-brand-orange hover:text-brand-orange"
                            }`}
                          >
                            {service}
                          </button>
                        ))}
                        {content.step3.supportingServices.map((service, i) => (
                          <button
                            key={`supporting-${i}`}
                            onClick={() => toggleArrayItem("supportingServices", service)}
                            className={`px-5 py-3 rounded-[4px] border font-bold text-sm transition-all duration-200 ${
                              formData.supportingServices.includes(service)
                                ? "bg-brand-orange text-white border-brand-orange"
                                : "bg-white text-brand-black border-gray-dark hover:border-brand-orange hover:text-brand-orange"
                            }`}
                          >
                            {service}
                          </button>
                        ))}
                      </div>
                      {renderError("services")}
                    </div>
                  )}

                  {/* Step 4 */}
                  {currentStep === 3 && (
                    <div className="flex flex-col gap-8">
                      <h3 className="text-3xl lg:text-4xl font-black text-brand-black mb-4">{content.step4.title}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label className="font-semibold text-brand-black text-sm">{content.step4.industryLabel}</label>
                          <input type="text" name="industry" value={formData.industry} onChange={handleInputChange} placeholder={content.step4.industryPlaceholder} className={inputClass} />
                          {renderError("industry")}
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-semibold text-brand-black text-sm">{content.step4.websiteLabel}</label>
                          <input type="url" name="website" value={formData.website} onChange={handleInputChange} placeholder={content.step4.websitePlaceholder} className={inputClass} dir="ltr" />
                        </div>
                        <div className="flex flex-col gap-2 md:col-span-2">
                          <label className="font-semibold text-brand-black text-sm">{content.step4.socialLabel}</label>
                          <input type="text" name="social" value={formData.social} onChange={handleInputChange} placeholder={content.step4.socialPlaceholder} className={inputClass} dir="ltr" />
                        </div>
                        <div className="flex flex-col gap-2 md:col-span-2 mt-2">
                          <label className="font-semibold text-brand-black text-sm">{content.step4.descriptionLabel}</label>
                          <textarea 
                            name="description" 
                            value={formData.description} 
                            onChange={handleInputChange} 
                            placeholder={content.step4.descriptionPlaceholder} 
                            className={`${inputClass} min-h-[150px] resize-y`}
                          />
                          {renderError("description")}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 5 */}
                  {currentStep === 4 && (
                    <div className="flex flex-col gap-10">
                      <h3 className="text-3xl lg:text-4xl font-black text-brand-black mb-2">{content.step5.title}</h3>
                      
                      <div className="flex flex-col gap-4">
                        <label className="font-bold text-brand-black">{content.step5.timelineLabel}</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {content.step5.timelineOptions.map((opt, i) => (
                            <button
                              key={i}
                              onClick={() => {
                                setFormData((prev) => ({ ...prev, timeline: opt }));
                                if (errors.timeline) setErrors((prev) => ({ ...prev, timeline: "" }));
                              }}
                              className={`p-4 text-start border rounded-[4px] font-semibold transition-all duration-200 ${
                                formData.timeline === opt
                                  ? "border-brand-orange bg-brand-white-warm text-brand-orange"
                                  : "border-gray-dark bg-white text-brand-black hover:border-brand-black"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${formData.timeline === opt ? "border-brand-orange" : "border-gray-300"}`}>
                                  {formData.timeline === opt && <div className="w-2 h-2 bg-brand-orange rounded-full" />}
                                </div>
                                {opt}
                              </div>
                            </button>
                          ))}
                        </div>
                        {renderError("timeline")}
                      </div>

                      <div className="flex flex-col gap-4">
                        <label className="font-bold text-brand-black">{content.step5.budgetLabel}</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {content.step5.budgetOptions.map((opt, i) => (
                            <button
                              key={i}
                              onClick={() => setFormData((prev) => ({ ...prev, budget: opt }))}
                              className={`p-4 text-start border rounded-[4px] font-semibold transition-all duration-200 ${
                                formData.budget === opt
                                  ? "border-brand-orange bg-brand-white-warm text-brand-orange"
                                  : "border-gray-dark bg-white text-brand-black hover:border-brand-black"
                              }`}
                              dir="ltr"
                            >
                              <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse text-end' : ''}`}>
                                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${formData.budget === opt ? "border-brand-orange" : "border-gray-300"}`}>
                                  {formData.budget === opt && <div className="w-2 h-2 bg-brand-orange rounded-full" />}
                                </div>
                                {opt}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 6 */}
                  {currentStep === 5 && (
                    <div className="flex flex-col gap-8">
                      <h3 className="text-3xl lg:text-4xl font-black text-brand-black mb-4">{content.step6.title}</h3>
                      
                      <div className="flex flex-col gap-4">
                        <label className="font-bold text-brand-black">{content.step6.preferredContactLabel}</label>
                        <div className="flex flex-wrap gap-4">
                          {content.step6.contactOptions.map((opt, i) => (
                            <button
                              key={i}
                              onClick={() => {
                                setFormData((prev) => ({ ...prev, contactMethod: opt }));
                                if (errors.contactMethod) setErrors((prev) => ({ ...prev, contactMethod: "" }));
                              }}
                              className={`px-6 py-4 rounded-[4px] border font-semibold transition-all duration-200 ${
                                formData.contactMethod === opt
                                  ? "bg-brand-orange text-white border-brand-orange"
                                  : "bg-brand-white text-brand-black border-transparent hover:border-brand-orange"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                        {renderError("contactMethod")}
                      </div>

                      <div className="flex flex-col gap-2 mt-4">
                        <label className="font-semibold text-brand-black text-sm">{content.step6.notesLabel}</label>
                        <textarea 
                          name="notes" 
                          value={formData.notes} 
                          onChange={handleInputChange} 
                          placeholder={content.step6.notesPlaceholder} 
                          className={`${inputClass} min-h-[120px] resize-y`}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Navigation Actions */}
                <div className="mt-12 pt-6 border-t border-gray-dark flex items-center justify-between">
                  {currentStep > 0 ? (
                    <button
                      onClick={handleBack}
                      className="font-bold text-brand-gray hover:text-brand-black transition-colors px-4 py-2"
                    >
                      {content.navigation.back}
                    </button>
                  ) : (
                    <div></div> // Empty div for spacing
                  )}
                  
                  <button
                    onClick={handleNext}
                    disabled={isSubmitting}
                    className="bg-brand-orange text-white font-bold px-10 py-4 rounded-[4px] hover:bg-orange-600 transition-all hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting 
                      ? (isRtl ? "جاري الإرسال..." : "Submitting...") 
                      : (currentStep === 5 ? content.navigation.submit : content.navigation.next)}
                  </button>
                </div>

              </div>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
};
