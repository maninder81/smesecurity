"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Loader2,
  CheckCircle,
  AlertCircle,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const companySizes = ["1-5", "6-20", "21-50", "51-200", "200+"];

const serviceInterests = [
  "Free Tools",
  "Cyber Health Check",
  "Security Retainer",
  "Training",
  "Other",
];

interface FormData {
  name: string;
  email: string;
  companyName: string;
  companySize: string;
  serviceInterest: string;
  message: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    companyName: "",
    companySize: "",
    serviceInterest: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          companyName: "",
          companySize: "",
          serviceInterest: "",
          message: "",
        });
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMessage("We couldn't connect. Your message is still in the form, so please try again.");
      setStatus("error");
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-blue)_0%,_transparent_50%)] opacity-15" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Get in <span className="text-blue">Touch</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              Whether you have a question about our services, need a quote, or
              want to discuss your organisation&apos;s security — we&apos;re
              here to help.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1fr_380px]">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-navy">
                  Send Us a Message
                </CardTitle>
                <CardDescription>
                  Fill in the form below and we&apos;ll get back to you within
                  one business day.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {status === "success" ? (
                  <div className="flex flex-col items-center gap-4 py-12 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green/10">
                      <CheckCircle className="h-8 w-8 text-green" />
                    </div>
                    <h3 className="text-lg font-semibold text-navy">
                      Message Sent Successfully
                    </h3>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Thanks for reaching out. We&apos;ll review your message
                      and get back to you within one business day.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setStatus("idle")}
                      className="mt-2"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Name <span className="text-red">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-red">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Company Name */}
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <Input
                        id="companyName"
                        name="companyName"
                        type="text"
                        placeholder="Your company name"
                        value={formData.companyName}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Company Size */}
                    <div className="space-y-2">
                      <Label htmlFor="companySize">Company Size</Label>
                      <select
                        id="companySize"
                        name="companySize"
                        value={formData.companySize}
                        onChange={handleChange}
                        className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="">Select company size</option>
                        {companySizes.map((size) => (
                          <option key={size} value={size}>
                            {size} employees
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Service Interest */}
                    <div className="space-y-2">
                      <Label htmlFor="serviceInterest">
                        Service Interest
                      </Label>
                      <select
                        id="serviceInterest"
                        name="serviceInterest"
                        value={formData.serviceInterest}
                        onChange={handleChange}
                        className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="">
                          What are you interested in?
                        </option>
                        {serviceInterests.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label htmlFor="message">
                        Message <span className="text-red">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your security needs or questions..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="min-h-[120px]"
                      />
                    </div>

                    {/* Error */}
                    {status === "error" && (
                      <div role="alert" className="flex items-center gap-2 rounded-lg border border-red/20 bg-red/5 px-4 py-3 text-sm text-red">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Submit */}
                    <Button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full bg-blue text-white hover:bg-blue/90"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-navy">
                    Direct Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <a
                    href="mailto:hello@smesecurity.com"
                    className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-navy"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue/10 text-blue">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-navy">Email</p>
                      <p>hello@smesecurity.com</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue/10 text-blue">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-navy">Phone</p>
                      <p>Coming soon</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-navy">Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue/10 text-blue">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-navy">Serving SMEs Globally</p>
                      <p className="mt-1">
                        We work with small and medium businesses around the
                        world.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-navy text-white">
                <CardContent>
                  <h3 className="font-semibold">
                    Need urgent help with a security incident?
                  </h3>
                  <p className="mt-2 text-sm text-gray-300">
                    If you suspect a breach or active attack, email us with
                    &quot;URGENT&quot; in the subject line and we&apos;ll
                    prioritise your case.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
