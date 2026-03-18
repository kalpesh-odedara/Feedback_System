import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Login = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { toast } = useToast();

    useEffect(() => {
        const user = localStorage.getItem("userName");
        if (user) {
            navigate("/");
        }
    }, [navigate]);

    const handleLogin = (e) => {
        e.preventDefault();
        if (!name || !email || !password) {
            toast({
                title: "Error",
                description: "Please fill in all fields",
                variant: "destructive",
            });
            return;
        }

        // Store user data
        localStorage.setItem("userName", name);
        localStorage.setItem("userEmail", email);

        // Store login history for admin
        const loginHistory = JSON.parse(localStorage.getItem("login_data") || "[]");
        loginHistory.push({ name, email, timestamp: new Date().toISOString() });
        localStorage.setItem("login_data", JSON.stringify(loginHistory));

        toast({
            title: "Welcome!",
            description: `Good to see you, ${name}!`,
        });

        navigate("/");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 hero-gradient">
            <Card className="w-full max-w-md shadow-2xl bg-white/95 backdrop-blur-sm border-gold/20">
                <CardHeader className="space-y-1 flex flex-col items-center text-center">
                    <div className="h-12 w-12 bg-gold/10 rounded-full flex items-center justify-center mb-2">
                        <GraduationCap className="h-8 w-8 text-gold" />
                    </div>
                    <CardTitle className="text-2xl font-serif font-bold text-navy">Welcome Back</CardTitle>
                    <CardDescription>Enter your details to access the portal</CardDescription>
                </CardHeader>
                <form onSubmit={handleLogin}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                id="name"
                                placeholder="Ex: Samay Raina"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="border-gray-200 focus:border-gold focus:ring-gold"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="border-gray-200 focus:border-gold focus:ring-gold"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="border-gray-200 focus:border-gold focus:ring-gold"
                            />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" className="w-full bg-navy hover:bg-navy-light text-white font-medium py-2.5">
                            Sign In
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
};

export default Login;
