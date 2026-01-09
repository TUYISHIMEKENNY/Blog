'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormData {
  name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  category?: string;
  subject?: string;
  message?: string;
}

interface ContactFormSectionProps {
  className?: string;
}

const ContactFormSection: React.FC<ContactFormSectionProps> = ({ className = '' }) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const categories = [
    { value: '', label: 'Select a category' },
    { value: 'general', label: 'General Inquiry' },
    { value: 'content', label: 'Content Submission' },
    { value: 'partnership', label: 'Partnership & Advertising' },
    { value: 'story', label: 'Share Your Success Story' },
    { value: 'question', label: 'Ask an Expert' },
    { value: 'feedback', label: 'Feedback & Suggestions' },
    { value: 'technical', label: 'Technical Support' }
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        category: '',
        subject: '',
        message: ''
      });

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };

  if (!isHydrated) {
    return (
      <section className={`py-16 lg:py-20 bg-surface ${className}`}>
        <div className="max-w-4xl mx-auto px-4 lg:px-8">
          <div className="bg-card border border-border rounded-xl p-8 lg:p-12">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="space-y-4">
                <div className="h-12 bg-muted rounded"></div>
                <div className="h-12 bg-muted rounded"></div>
                <div className="h-32 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-16 lg:py-20 bg-surface ${className}`}>
      <div className="max-w-4xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Send Us a Message
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Fill out the form below and our team will get back to you within 24 hours
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-8 lg:p-12 shadow-brand">
          {submitSuccess && (
            <div className="mb-8 p-4 bg-success/10 border border-success rounded-lg flex items-start gap-3">
              <Icon name="CheckCircleIcon" size={24} className="text-success flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-success mb-1">Message Sent Successfully!</p>
                <p className="text-sm text-text-secondary">
                  Thank you for reaching out. We'll respond to your inquiry within 24 hours.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Full Name <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-background border ${
                    errors.name ? 'border-destructive' : 'border-input'
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-smooth`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-destructive flex items-center gap-1">
                    <Icon name="ExclamationCircleIcon" size={16} />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address <span className="text-destructive">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-background border ${
                    errors.email ? 'border-destructive' : 'border-input'
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-smooth`}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-destructive flex items-center gap-1">
                    <Icon name="ExclamationCircleIcon" size={16} />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-foreground mb-2">
                Inquiry Category <span className="text-destructive">*</span>
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-background border ${
                  errors.category ? 'border-destructive' : 'border-input'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-smooth`}
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-destructive flex items-center gap-1">
                  <Icon name="ExclamationCircleIcon" size={16} />
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                Subject <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-background border ${
                  errors.subject ? 'border-destructive' : 'border-input'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-smooth`}
                placeholder="Brief description of your inquiry"
              />
              {errors.subject && (
                <p className="mt-1 text-sm text-destructive flex items-center gap-1">
                  <Icon name="ExclamationCircleIcon" size={16} />
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Message <span className="text-destructive">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className={`w-full px-4 py-3 bg-background border ${
                  errors.message ? 'border-destructive' : 'border-input'
                } rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-smooth resize-none`}
                placeholder="Tell us more about your inquiry..."
              />
              {errors.message && (
                <p className="mt-1 text-sm text-destructive flex items-center gap-1">
                  <Icon name="ExclamationCircleIcon" size={16} />
                  {errors.message}
                </p>
              )}
              <p className="mt-2 text-sm text-text-secondary">
                Minimum 20 characters required
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth shadow-brand flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Icon name="PaperAirplaneIcon" size={20} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;