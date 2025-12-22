import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { FileText, Download, AlertCircle, Printer, X } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { getInstituteByName, INSTITUTES } from "@/lib/institutes";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

interface LetterData {
  letter_content: string;
  created_at: string;
  request: {
    student_name: string;
    institution: string;
    mentor_name: string;
    recommendation_for: string;
    key_skills?: string;
    personal_qualities?: string;
  } | null;
}

const ViewLetter = () => {
  const [searchParams] = useSearchParams();
  const [letterData, setLetterData] = useState<LetterData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);

  const token = searchParams.get("token");

  useEffect(() => {
    if (token) {
      fetchLetter();
    } else {
      setError("Invalid access link");
      setIsLoading(false);
    }
  }, [token]);

  // const fetchLetter = async () => {
  //   try {
  //     const { data, error } = await supabase
  //       .from("recommendation_letters")
  //       .select(`
  //         letter_content,
  //         created_at,
  //         request:recommendation_requests(
  //           student_name,
  //           institution,
  //           mentor_name,
  //           recommendation_for,
  //           key_skills,
  //           personal_qualities
  //         )
  //       `)
  //       .eq("access_token", token)
  //       .single();

  //     if (error) throw error;
      
  //     setLetterData({
  //       letter_content: data.letter_content,
  //       created_at: data.created_at,
  //       request: Array.isArray(data.request) ? data.request[0] : data.request,
  //     });
  //   } catch (err: any) {
  //     setError("Letter not found or access denied");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const fetchLetter = async () => {
    try {
      const { data, error } = await supabase
        .from("recommendation_letters")
        .select(`
          letter_content,
          created_at,
          request:recommendation_requests(
            student_name,
            institution,
            mentor_name,
            recommendation_for
          )
        `)
        .eq("access_token", token)
        .single();

      if (error) throw error;
      
      setLetterData({
        letter_content: data.letter_content,
        created_at: data.created_at,
        request: Array.isArray(data.request) ? data.request[0] : data.request,
      });
    } catch (err: any) {
      setError("Letter not found or access denied");
    } finally {
      setIsLoading(false);
    }
  };

  const generateReferenceNumber = () => {
    const year = new Date().getFullYear().toString().slice(-2);
    const random = Math.floor(1000 + Math.random() * 9000);
    return `REF-${year}-${random}`;
  };

  const formatLetterContent = () => {
    if (!letterData) return [];

    const content = letterData.letter_content;
    const request = letterData.request;

    // Split content into paragraphs
    const paragraphs = content.split("\n\n").filter(p => p.trim());

    // Add structured sections for skills and qualities if they exist
    const structuredSections = [];

    paragraphs.forEach(para => {
      structuredSections.push(para);
    });

    // Add skills section if provided
    if (request?.key_skills && request.key_skills.trim()) {
      const skills = request.key_skills.split(',').map(s => s.trim()).filter(s => s);
      if (skills.length > 0) {
        structuredSections.push(
          `**Key Skills and Competencies:**\n${skills.map(skill => `• ${skill}`).join('\n')}`
        );
      }
    }

    // Add personal qualities section if provided
    if (request?.personal_qualities && request.personal_qualities.trim()) {
      const qualities = request.personal_qualities.split(',').map(q => q.trim()).filter(q => q);
      if (qualities.length > 0) {
        structuredSections.push(
          `**Personal Attributes:**\n${qualities.map(quality => `• ${quality}`).join('\n')}`
        );
      }
    }

    return structuredSections;
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (!letterRef.current) return;
    
    setIsGeneratingPdf(true);
    try {
      // Wait for images to load before generating PDF
      const images = letterRef.current.getElementsByTagName('img');
      await Promise.all(
        Array.from(images).map(img => {
          if (img.complete) return Promise.resolve();
          return new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
          });
        })
      );

      const canvas = await html2canvas(letterRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: "#ffffff",
        imageTimeout: 0,
        onclone: (clonedDoc) => {
          // Ensure images are visible in cloned document
          const clonedImages = clonedDoc.getElementsByTagName('img');
          Array.from(clonedImages).forEach((img) => {
            img.style.display = 'block';
          });
        }
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;
      
      pdf.addImage(imgData, "PNG", imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`recommendation-letter-${letterData?.request?.student_name?.replace(/\s+/g, "-") || "document"}.pdf`);
    } catch (err) {
      console.error("PDF generation error:", err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const institute = letterData?.request?.institution 
    ? getInstituteByName(letterData.request.institution) 
    : INSTITUTES[0];

  const formattedDate = letterData?.created_at 
    ? new Date(letterData.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

  const formattedContent = formatLetterContent();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16 print:pt-0 print:pb-0">
        <div className="container max-w-4xl mx-auto px-4">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-muted-foreground">Loading your letter...</p>
            </div>
          ) : error ? (
            <div className="bg-card border border-destructive/50 rounded-lg p-12 text-center">
              <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
              <h2 className="text-xl font-display font-bold text-foreground mb-2">
                Access Denied
              </h2>
              <p className="text-muted-foreground">{error}</p>
            </div>
          ) : (
            <>
              {/* Letter Document */}
                            <div 
                ref={letterRef}
                className="bg-white rounded-lg shadow-xl print:shadow-none print:rounded-none"
                style={{ 
                  aspectRatio: "8.5/11",
                  maxWidth: "816px",
                  margin: "0 auto",
                  overflow: "visible"
                }}
              >
                <div className="p-8 md:p-12 h-full flex flex-col" style={{ color: "#1a1a1a" }}>
                  {/* Header with Logo */}
                  <div className="flex items-center justify-between border-b-2 pb-4 mb-6" style={{ borderColor: institute?.color || "#0066CC" }}>
                    <div className="flex items-center gap-4">
                      <img 
                        src={institute?.logo || "/institutes/nanotechx-logo.svg"} 
                        alt={institute?.name || "Institute"} 
                        className="h-16 w-auto object-contain"
                        crossOrigin="anonymous"
                        style={{ display: 'block', maxHeight: '64px' }}
                      />
                    </div>
                  </div>

                  {/* Reference and Date */}
                  <div className="flex justify-between text-sm mb-8">
                    <div>
                      <span className="font-semibold">Reference:</span> {generateReferenceNumber()}
                    </div>
                    <div>
                      {formattedDate}
                    </div>
                  </div>

                  {/* Title */}
                  <h1 
                    className="text-2xl md:text-3xl font-serif text-center mb-8 italic"
                    style={{ color: institute?.color || "#0066CC" }}
                  >
                    Letter of Recommendation
                  </h1>

                  {/* Letter Body */}
                  <div className="flex-1 text-sm md:text-base leading-relaxed space-y-4 font-serif">
                    {formattedContent.map((paragraph, index) => {
                      // Check if this is a structured section (Skills or Qualities)
                      if (paragraph.includes('**') && paragraph.includes('•')) {
                        const [title, ...items] = paragraph.split('\n');
                        const cleanTitle = title.replace(/\*\*/g, '');
                        
                        return (
                          <div key={index} className="my-4">
                            <p className="font-bold mb-2">{cleanTitle}</p>
                            <ul className="list-none pl-4 space-y-1">
                              {items.map((item, i) => (
                                <li key={i} className="text-justify">{item}</li>
                              ))}
                            </ul>
                          </div>
                        );
                      }
                      
                      return (
                        <p key={index} className="text-justify">
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>

                  {/* Signature Section */}
                  <div className="mt-8 pt-6 border-t" style={{ borderColor: "#e5e5e5" }}>
                    <div className="font-serif italic text-xl mb-2" style={{ fontFamily: "cursive" }}>
                      {letterData?.request?.mentor_name || "Dr. Mentor Name"}
                    </div>
                    <div className="space-y-1 text-sm">
                      <p className="font-bold">{letterData?.request?.mentor_name || "Dr. Mentor Name"}</p>
                      <p className="text-gray-600">{institute?.fullName}</p>
                      <p className="text-gray-600">{institute?.address}</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-4 mt-8 print:hidden">
                <Button 
                  onClick={handlePrint}
                  className="gap-2"
                  style={{ backgroundColor: institute?.color || "#0066CC" }}
                >
                  <Printer className="w-4 h-4" />
                  Print
                </Button>
                <Button 
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  variant="destructive"
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  {isGeneratingPdf ? "Generating..." : "PDF"}
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.history.back()}
                  className="gap-2"
                >
                  <X className="w-4 h-4" />
                  Close
                </Button>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />

      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #letter-content, #letter-content * {
            visibility: visible;
          }
          #letter-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          nav, footer, .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ViewLetter;