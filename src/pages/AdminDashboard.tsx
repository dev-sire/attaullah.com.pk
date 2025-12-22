import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { LogOut, FileText, Check, X, Eye, Send } from "lucide-react";
import type { Database } from "@/integrations/supabase/type";
import { getInstituteByName } from "@/lib/institutes";
import { sendLetterApprovalEmail } from "@/lib/send-mail";

type RecommendationRequest = Database["public"]["Tables"]["recommendation_requests"]["Row"];

const AdminDashboard = () => {
  const [requests, setRequests] = useState<RecommendationRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<RecommendationRequest | null>(null);
  const [letterContent, setLetterContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    checkAuth();
    fetchRequests();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/admin");
      return;
    }

    const { data: roleData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", session.user.id)
      .eq("role", "admin")
      .single();

    if (!roleData) {
      await supabase.auth.signOut();
      navigate("/admin");
    }
  };

  const fetchRequests = async () => {
    try {
      const { data, error } = await supabase
        .from("recommendation_requests")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setRequests(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch requests",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin");
  };

  const generateLetter = (request: RecommendationRequest) => {
    const institute = getInstituteByName(request.institution);

    const letter = `To Whom It May Concern,

I am pleased to write this letter of recommendation for ${request.student_name}, who has been associated with ${institute?.fullName || request.institution} under my direct supervision and mentorship.

During our professional engagement, I have had the opportunity to observe ${request.student_name}'s exceptional capabilities firsthand. They have consistently demonstrated proficiency in ${request.skills}, showcasing both technical excellence and a strong work ethic.

What distinguishes ${request.student_name} from their peers is their remarkable combination of ${request.qualities}. These qualities have contributed significantly to their success and made them a valued member of our academic and research community.

This recommendation is provided in support of ${request.student_name}'s application for ${request.recommendation_for}. Based on my comprehensive assessment of their abilities, character, and potential, I am confident they will excel in any endeavor they pursue.

I recommend ${request.student_name} without reservation. Should you require any additional information or clarification, please do not hesitate to contact me.`;

    return letter;
  };

  const handleViewRequest = (request: RecommendationRequest) => {
    setSelectedRequest(request);
    setLetterContent(generateLetter(request));
  };

  const handleApproveAndSend = async () => {
    if (!selectedRequest) return;

    setIsSending(true);
    try {
      // Save the letter to the database
      const { data: letterData, error: letterError } = await supabase
        .from("recommendation_letters")
        .insert([{
          request_id: selectedRequest.id,
          letter_content: letterContent,
        }])
        .select()
        .single();

      if (letterError) throw letterError;

      // Update request status
      const { error: updateError } = await supabase
        .from("recommendation_requests")
        .update({ status: "approved" })
        .eq("id", selectedRequest.id);

      if (updateError) throw updateError;

      // Send email notification using EmailJS
      const emailResult = await sendLetterApprovalEmail(
        selectedRequest.student_email,
        selectedRequest.student_name,
        letterData.access_token
      );

      if (!emailResult.success) {
        console.error("Email error:", emailResult.error);
        // Don't throw - letter is saved, just notify about email issue
        toast({
          title: "Letter Approved",
          description: "Letter saved but email notification failed. Student can still access the letter.",
        });
      } else {
        toast({
          title: "Success!",
          description: "Letter approved and sent to the student.",
        });
      }

      setSelectedRequest(null);
      fetchRequests();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to process request",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };
  const handleReject = async (requestId: string) => {
    try {
      const { error } = await supabase
        .from("recommendation_requests")
        .update({ status: "rejected" })
        .eq("id", requestId);

      if (error) throw error;

      toast({
        title: "Request Rejected",
        description: "The request has been rejected.",
      });

      fetchRequests();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to reject request",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary">Pending</Badge>;
      case "approved":
        return <Badge className="bg-green-500 hover:bg-green-600">Approved</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-display font-bold">Admin Dashboard</h1>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Card className="border-border/50 card-shadow">
          <CardHeader>
            <CardTitle className="font-display">Recommendation Requests</CardTitle>
            <CardDescription>
              Manage and process student recommendation letter requests
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">Loading...</div>
            ) : requests.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No requests yet
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Institution</TableHead>
                      <TableHead>Purpose</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {requests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell className="font-medium">{request.student_name}</TableCell>
                        <TableCell>{request.student_email}</TableCell>
                        <TableCell>{request.institution}</TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {request.recommendation_for}
                        </TableCell>
                        <TableCell>{getStatusBadge(request.status)}</TableCell>
                        <TableCell>
                          {new Date(request.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewRequest(request)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            {request.status === "pending" && (
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleReject(request.id)}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display">
              Recommendation Letter for {selectedRequest?.student_name}
            </DialogTitle>
            <DialogDescription>
              Review and edit the letter before sending
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Institution:</span>
                <p className="font-medium">{selectedRequest?.institution}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Purpose:</span>
                <p className="font-medium">{selectedRequest?.recommendation_for}</p>
              </div>
            </div>
            <Textarea
              value={letterContent}
              onChange={(e) => setLetterContent(e.target.value)}
              className="min-h-[400px] font-mono text-sm"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedRequest(null)}>
              Cancel
            </Button>
            {selectedRequest?.status === "pending" && (
              <Button onClick={handleApproveAndSend} disabled={isSending}>
                {isSending ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Approve & Send
                  </>
                )}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;