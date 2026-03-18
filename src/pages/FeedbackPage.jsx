import { useState } from "react";
import { Star, Send, User, BookOpen, Mic, MessageCircle, HelpCircle, Lightbulb, GraduationCap, TrendingUp, Compass } from "lucide-react";
import { toast } from "sonner";
import { saveFeedback, FACULTY_LIST } from "@/lib/feedback";
import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const SUBJECTS = [
  "C", "C++", "Java", "Python", "React.js", "Node.js", "Angular", "Bootstrap",
  "AI", "ML", "Cyber Security", "Cloud Computing", "SAD", "UI/UX",
  "System Software", "Django", "SEO", "Software Engineering",
  "C#.net", "ASP.net", "Vb.net", "F#.net"
];

const RATING_CRITERIA = [
  { key: "behavior", label: "Behavior", icon: User, desc: "Professionalism and interaction with students" },
  { key: "materialContent", label: "Material Content", icon: BookOpen, desc: "Quality and relevance of course material" },
  { key: "presentationSkills", label: "Presentation Skills", icon: Mic, desc: "Clarity and engagement during lectures" },
  { key: "communicationSkills", label: "Communication Skills", icon: MessageCircle, desc: "Ability to convey concepts clearly" },
  { key: "helpful", label: "Helpfulness", icon: HelpCircle, desc: "Willingness to assist students" },
  { key: "realLifeExamples", label: "Real Life Examples", icon: Lightbulb, desc: "Use of practical examples" },
  { key: "teachingQuality", label: "Teaching Quality", icon: GraduationCap, desc: "Overall effectiveness of teaching" },
  { key: "futureUsable", label: "Future Applicability", icon: TrendingUp, desc: "Relevance to future career/studies" },
  { key: "teachingMethod", label: "Teaching Method", icon: BookOpen, desc: "Pedagogical approach and techniques" },
  { key: "careerGuider", label: "Career Guidance", icon: Compass, desc: "Advice and direction for career growth" },
];

const RatingInput = ({ label, value, onChange, icon: Icon, desc }) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 mb-2">
        <div className="p-2 bg-gold/10 rounded-lg text-gold">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-semibold text-navy text-sm">{label}</h4>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3">
        <span className="text-xs font-medium text-gray-500 w-8">Poor</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              className="transition-transform hover:scale-110 focus:outline-none p-1"
              aria-label={`Rate ${n}`}
              title={`${n} Stars`}
            >
              <Star
                className={`h-6 w-6 transition-colors ${n <= (hover || value) ? "fill-gold text-gold" : "text-gray-200"
                  }`}
              />
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-gray-500 w-8 text-right">Great</span>
      </div>
    </div>
  );
};

const FeedbackPage = () => {
  const [form, setForm] = useState({
    facultyName: "",
    subject: "",
    ratings: RATING_CRITERIA.reduce((acc, criterion) => ({ ...acc, [criterion.key]: 0 }), {}),
    comments: "",
  });

  const handleRatingChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      ratings: { ...prev.ratings, [key]: value },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.facultyName) {
      toast.error("Please select a faculty member.");
      return;
    }
    if (!form.subject) {
      toast.error("Please select a subject.");
      return;
    }

    const unrated = RATING_CRITERIA.filter((c) => form.ratings[c.key] === 0);
    if (unrated.length > 0) {
      toast.error(`Please provide ratings for: ${unrated.map((c) => c.label).join(", ")}`);
      return;
    }

    const feedbackData = {
      facultyName: form.facultyName,
      subject: form.subject,
      ...form.ratings,
      ratings: form.ratings, // Store detailed ratings object for admin detailed view
      comments: form.comments,
      timestamp: new Date().toISOString(),
    };

    saveFeedback(feedbackData);
    toast.success("Feedback submitted successfully! Thank you.");

    setForm({
      facultyName: "",
      subject: "",
      ratings: RATING_CRITERIA.reduce((acc, criterion) => ({ ...acc, [criterion.key]: 0 }), {}),
      comments: "",
    });
  };

  return (
    <Layout>
      <section className="py-12 md:py-20 bg-gray-50/50 min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold font-serif mb-3 text-navy">
              Faculty <span className="text-gold">Feedback</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Your honest feedback is crucial for maintaining educational standards.
              Please rate the faculty on the following parameters.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Selection Section */}
            <Card className="border-t-4 border-t-gold shadow-md">
              <CardContent className="pt-6 grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-base font-semibold text-navy">Select Faculty</Label>
                  <select
                    className="w-full h-12 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                    value={form.facultyName}
                    onChange={(e) => setForm({ ...form, facultyName: e.target.value })}
                  >
                    <option value="">Choose a faculty member...</option>
                    {FACULTY_LIST.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-semibold text-navy">Select Subject</Label>
                  <select
                    className="w-full h-12 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  >
                    <option value="">Choose a subject...</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Ratings Grid */}
            <div>
              <Label className="text-lg font-bold text-navy mb-4 block border-b pb-2">Feedback Criteria</Label>
              <div className="grid md:grid-cols-2 gap-4">
                {RATING_CRITERIA.map((criterion) => (
                  <RatingInput
                    key={criterion.key}
                    label={criterion.label}
                    desc={criterion.desc}
                    icon={criterion.icon}
                    value={form.ratings[criterion.key]}
                    onChange={(val) => handleRatingChange(criterion.key, val)}
                  />
                ))}
              </div>
            </div>

            {/* Comments Section */}
            <Card className="shadow-sm">
              <CardContent className="pt-6 space-y-2">
                <Label className="text-base font-semibold text-navy">Additional Comments</Label>
                <Textarea
                  rows={4}
                  maxLength={1000}
                  className="resize-none focus-visible:ring-gold"
                  placeholder="Share any additional thoughts, suggestions, or specific examples..."
                  value={form.comments}
                  onChange={(e) => setForm({ ...form, comments: e.target.value })}
                />
                <p className="text-xs text-muted-foreground text-right">{form.comments.length}/1000</p>
              </CardContent>
            </Card>

            <button
              type="submit"
              className="w-full md:w-auto md:px-12 mx-auto flex items-center justify-center gap-2 bg-navy hover:bg-navy-light text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <Send className="h-5 w-5" /> Submit Feedback
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default FeedbackPage;
