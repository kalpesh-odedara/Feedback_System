import { BookOpen, Target, Users, TrendingUp } from "lucide-react";
import Layout from "@/components/Layout";
const AboutPage = () => {
    return (<Layout>
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold font-serif text-center mb-4">
            About <span className="text-gold">FacultyPulse</span>
          </h1>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Understanding the role of student feedback in building a culture of continuous academic improvement.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {[
            { icon: Target, title: "Our Mission", text: "To bridge the gap between students and educators by creating a transparent, respectful channel for academic feedback that drives meaningful change." },
            { icon: Users, title: "For Students", text: "Your perspective is invaluable. This platform ensures your voice is heard in a structured, constructive manner that leads to real improvements." },
            { icon: BookOpen, title: "For Faculty", text: "Feedback is a mirror for growth. Our system provides actionable insights across teaching quality, punctuality, and student support." },
            { icon: TrendingUp, title: "Continuous Improvement", text: "Data-driven feedback cycles help institutions track progress over semesters and recognize outstanding educators." },
        ].map((item) => (<div key={item.title} className="card-academic animate-fade-in">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold-light mb-4">
                  <item.icon className="h-6 w-6 text-gold"/>
                </div>
                <h3 className="text-xl font-bold font-serif mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
              </div>))}
          </div>
        </div>
      </section>
    </Layout>);
};
export default AboutPage;
