import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { toast } from "sonner";
import Layout from "@/components/Layout";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    // Store contact data for admin
    const contactHistory = JSON.parse(localStorage.getItem("contact_data") || "[]");
    contactHistory.push({ ...form, timestamp: new Date().toISOString() });
    localStorage.setItem("contact_data", JSON.stringify(contactHistory));

    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Layout>
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-lg">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-light mb-4">
              <Mail className="h-7 w-7 text-gold" />
            </div>
            <h1 className="text-4xl font-bold font-serif">Contact <span className="text-gold">Us</span></h1>
            <p className="text-muted-foreground mt-2">Have questions or suggestions? Reach out to us.</p>
          </div>

          <form onSubmit={handleSubmit} className="card-academic space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                maxLength={100}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                maxLength={255}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                rows={4}
                maxLength={1000}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-md font-medium hover:bg-navy-light transition"
            >
              <Send className="h-4 w-4" /> Send Message
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
