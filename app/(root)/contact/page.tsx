'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Get in Touch
          </h1>
          <p className="text-lg text-muted-foreground">
            Have a question or feedback? We&apos;d love to hear from you. Contact
            us using any of the methods below.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Cards */}
            <div className="card-base p-8">
              <Mail className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Email</h3>
              <a
                href="mailto:support@ecommercehub.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                support@ecommercehub.com
              </a>
              <p className="text-sm text-muted-foreground mt-2">
                We&apos;ll respond within 24 hours
              </p>
            </div>

            <div className="card-base p-8">
              <Phone className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Phone</h3>
              <a
                href="tel:+15551234567"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                +1 (555) 123-4567
              </a>
              <p className="text-sm text-muted-foreground mt-2">
                Monday to Friday, 9 AM - 6 PM EST
              </p>
            </div>

            <div className="card-base p-8">
              <MapPin className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Address</h3>
              <p className="text-muted-foreground">
                123 Commerce Street
                <br />
                New York, NY 10001
                <br />
                United States
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <div className="card-base p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Send us a Message
              </h2>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-800">
                  <p className="font-semibold">Thank you for your message!</p>
                  <p>We&apos;ll get back to you as soon as possible.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="What is this about?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="input-field resize-none"
                      placeholder="Tell us more..."
                    />
                  </div>

                  <button type="submit" className="w-full btn-primary py-3">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Hours */}
      <section className="section-padding bg-card border-t border-border">
        <div className="container-custom">
          <div className="flex items-center justify-center space-x-4 text-center">
            <Clock className="h-8 w-8 text-primary" />
            <div>
              <p className="font-semibold text-foreground mb-1">Customer Support Hours</p>
              <p className="text-muted-foreground">
                Monday - Friday: 9 AM - 6 PM EST | Saturday - Sunday: 10 AM - 4 PM EST
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
