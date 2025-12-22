import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Send, CheckCircle } from "lucide-react";
import { INSTITUTES } from "@/lib/institutes";

const formSchema = z.object({
  student_name: z.string().min(2, "Name must be at least 2 characters"),
  student_email: z.string().email("Please enter a valid email"),
  institution: z.string().min(2, "Institution name is required"),
  mentor_name: z.string().min(2, "Mentor name is required"),
  recommendation_for: z.string().min(5, "Please specify what the recommendation is for"),
  skills: z.string().min(10, "Please describe your key skills"),
  qualities: z.string().min(10, "Please describe your qualities"),
});

type FormData = z.infer<typeof formSchema>;

const RecommendationRequest = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      student_name: "",
      student_email: "",
      institution: "",
      mentor_name: "",
      recommendation_for: "",
      skills: "",
      qualities: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from("recommendation_requests")
        .insert([{
          student_name: data.student_name,
          student_email: data.student_email,
          institution: data.institution,
          mentor_name: data.mentor_name,
          recommendation_for: data.recommendation_for,
          skills: data.skills,
          qualities: data.qualities,
        }]);

      if (error) throw error;

      setIsSubmitted(true);
      toast({
        title: "Request Submitted!",
        description: "Your recommendation letter request has been submitted successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to submit request",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="pt-24 pb-16">
          <div className="container max-w-2xl mx-auto px-4">
            <Card className="border-primary/20 card-shadow">
              <CardContent className="pt-12 pb-12 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Request Submitted Successfully!
                </h2>
                <p className="text-muted-foreground mb-6">
                  Thank you for your request. You will receive an email notification once your recommendation letter is ready.
                </p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline">
                  Submit Another Request
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container max-w-2xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Request a Recommendation Letter
            </h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Fill out the form below to request a personalized recommendation letter. Please provide accurate information.
            </p>
          </div>

          <Card className="border-border/50 card-shadow">
            <CardHeader>
              <CardTitle className="font-display">Student Information</CardTitle>
              <CardDescription>
                Please fill in all the required fields
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="student_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="student_email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="institution"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Institution</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select institution" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {INSTITUTES.map((institute) => (
                                <SelectItem key={institute.id} value={institute.name}>
                                  {institute.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="mentor_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mentor Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Prof. Jane Smith" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="recommendation_for"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Recommendation For</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Graduate School Application, Job Application" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="skills"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Key Skills</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe your technical and soft skills that should be highlighted..."
                            className="min-h-[100px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="qualities"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Personal Qualities</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe your personal qualities, achievements, and what makes you stand out..."
                            className="min-h-[100px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      "Submitting..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Submit Request
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RecommendationRequest;