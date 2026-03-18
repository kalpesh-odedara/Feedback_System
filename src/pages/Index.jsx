import { Link } from "react-router-dom";
import { GraduationCap, MessageSquare, BarChart3, Shield } from "lucide-react";
import Layout from "@/components/Layout";
const features = [
    {
        icon: MessageSquare,
        title: "Share Your Voice",
        description: "Provide constructive feedback to help faculty improve their teaching methods.",
    },
    {
        icon: BarChart3,
        title: "Data-Driven Insights",
        description: "Structured ratings across teaching, punctuality, and support dimensions.",
    },
    {
        icon: Shield,
        title: "Confidential & Secure",
        description: "Your feedback is handled with the utmost confidentiality and respect.",
    },
];
const Index = () => {
    return (<Layout>
      {/* Hero */}
      <section className="hero-gradient text-primary-foreground py-24 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <GraduationCap className="h-16 w-16 text-gold"/>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-serif">
            Faculty Feedback <span className="text-gold">System</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Empowering students to shape academic excellence through meaningful, constructive feedback.
          </p>
          <Link to="/feedback" className="inline-flex items-center gap-2 bg-gold text-accent-foreground px-8 py-3 rounded-lg font-semibold text-lg shadow-lg hover:brightness-110 transition">
            <MessageSquare className="h-5 w-5"/>
            Start Feedback
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center font-serif mb-12">
            Why Your Feedback <span className="text-gold">Matters</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((f) => (<div key={f.title} className="card-academic text-center animate-fade-in">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-light mb-4">
                  <f.icon className="h-7 w-7 text-gold"/>
                </div>
                <h3 className="text-xl font-bold font-serif mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
              </div>))}
          </div>
        </div>
      </section>
    </Layout>);
};
export default Index;
