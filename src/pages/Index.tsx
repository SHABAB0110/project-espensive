import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BarChart3, Lock, Smartphone, Wallet } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-muted">
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-md">
              <Wallet className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold">ExpenseTracker</h1>
          </div>
          <Button onClick={() => navigate("/auth")} variant="outline">
            Sign In
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <section className="text-center space-y-6 mb-20">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Take Control of Your
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Finances</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track, manage, and visualize your expenses with ease. Make smarter financial decisions with ExpenseTracker.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button onClick={() => navigate("/auth")} size="lg" className="shadow-lg">
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button onClick={() => navigate("/auth")} size="lg" variant="outline">
              View Demo
            </Button>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-8 mb-20">
          <Card className="shadow-md border-border/50 bg-gradient-card hover:shadow-lg transition-shadow">
            <CardContent className="pt-6 space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Visual Analytics</h3>
              <p className="text-muted-foreground">
                See your spending patterns with beautiful charts and insights at a glance.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md border-border/50 bg-gradient-card hover:shadow-lg transition-shadow">
            <CardContent className="pt-6 space-y-4">
              <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center">
                <Lock className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-xl font-bold">Secure & Private</h3>
              <p className="text-muted-foreground">
                Your financial data is encrypted and secure. Only you have access to your information.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md border-border/50 bg-gradient-card hover:shadow-lg transition-shadow">
            <CardContent className="pt-6 space-y-4">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold">Mobile Friendly</h3>
              <p className="text-muted-foreground">
                Track expenses on the go with our responsive design that works on any device.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="text-center space-y-6 bg-gradient-card rounded-3xl p-12 shadow-lg border border-border/50">
          <h3 className="text-3xl font-bold">Ready to get started?</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Join thousands of users who are already managing their finances smarter.
          </p>
          <Button onClick={() => navigate("/auth")} size="lg" className="shadow-md">
            Create Free Account
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </section>
      </main>

      <footer className="container mx-auto px-4 py-8 mt-16 border-t border-border/50">
        <p className="text-center text-muted-foreground">
          © 2025 ExpenseTracker. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Index;
