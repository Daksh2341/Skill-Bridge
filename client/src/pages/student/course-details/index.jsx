import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import VideoPlayer from "@/components/video-player";
import { AuthContext } from "@/context/auth-context";
import { StudentContext } from "@/context/student-context";
import {
  createPaymentService,
  fetchStudentViewCourseDetailsService,
} from "@/services";
import { CheckCircle, Globe, Lock, PlayCircle, Users, BookOpen } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

function StudentViewCourseDetailsPage() {
  const {
    studentViewCourseDetails, setStudentViewCourseDetails,
    currentCourseDetailsId, setCurrentCourseDetailsId,
    loadingState, setLoadingState,
  } = useContext(StudentContext);

  const { auth } = useContext(AuthContext);
  const [displayCurrentVideoFreePreview, setDisplayCurrentVideoFreePreview] = useState(null);
  const [showFreePreviewDialog, setShowFreePreviewDialog] = useState(false);
  const [approvalUrl, setApprovalUrl] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  async function fetchStudentViewCourseDetails() {
    const response = await fetchStudentViewCourseDetailsService(currentCourseDetailsId);
    if (response?.success) {
      setStudentViewCourseDetails(response?.data);
      setLoadingState(false);
    } else {
      setStudentViewCourseDetails(null);
      setLoadingState(false);
    }
  }

  function handleSetFreePreview(getCurrentVideoInfo) {
    setDisplayCurrentVideoFreePreview(getCurrentVideoInfo?.videoUrl);
  }

  async function handleCreatePayment() {
    const paymentPayload = {
      userId: auth?.user?._id,
      userName: auth?.user?.userName,
      userEmail: auth?.user?.userEmail,
      orderStatus: "pending",
      paymentMethod: "paypal",
      paymentStatus: "initiated",
      orderDate: new Date(),
      paymentId: "",
      payerId: "",
      instructorId: studentViewCourseDetails?.instructorId,
      instructorName: studentViewCourseDetails?.instructorName,
      courseImage: studentViewCourseDetails?.image,
      courseTitle: studentViewCourseDetails?.title,
      courseId: studentViewCourseDetails?._id,
      coursePricing: studentViewCourseDetails?.pricing,
    };
    const response = await createPaymentService(paymentPayload);
    if (response.success) {
      sessionStorage.setItem("currentOrderId", JSON.stringify(response?.data?.orderId));
      setApprovalUrl(response?.data?.approveUrl);
    }
  }

  useEffect(() => {
    if (displayCurrentVideoFreePreview !== null) setShowFreePreviewDialog(true);
  }, [displayCurrentVideoFreePreview]);

  useEffect(() => {
    if (currentCourseDetailsId !== null) fetchStudentViewCourseDetails();
  }, [currentCourseDetailsId]);

  useEffect(() => {
    if (id) setCurrentCourseDetailsId(id);
  }, [id]);

  useEffect(() => {
    if (!location.pathname.includes("course/details"))
      setStudentViewCourseDetails(null), setCurrentCourseDetailsId(null);
  }, [location.pathname]);

  if (loadingState) return (
    <div style={{ backgroundColor: "#09090b" }} className="min-h-screen px-6 py-12 space-y-4">
      <Skeleton className="h-8 w-2/3 bg-zinc-800" />
      <Skeleton className="h-4 w-1/2 bg-zinc-800" />
      <Skeleton className="h-64 w-full bg-zinc-800" />
    </div>
  );

  if (approvalUrl !== "") {
    window.location.href = approvalUrl;
  }

  const getIndexOfFreePreviewUrl =
    studentViewCourseDetails !== null
      ? studentViewCourseDetails?.curriculum?.findIndex((item) => item.freePreview)
      : -1;

  return (
    <div className="min-h-screen text-white" style={{ backgroundColor: "#09090b" }}>

      {/* Hero banner */}
      <div className="px-6 py-12 border-b border-zinc-800" style={{ backgroundColor: "#0f0f10" }}>
        <div className="max-w-5xl mx-auto">
          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3 block">
            {studentViewCourseDetails?.category}
          </span>
          <h1 className="text-3xl font-bold leading-tight mb-3 text-white">
            {studentViewCourseDetails?.title}
          </h1>
          <p className="text-zinc-400 text-base mb-6">{studentViewCourseDetails?.subtitle}</p>
          <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-500">
            <span>By <span className="text-zinc-200 font-medium">{studentViewCourseDetails?.instructorName}</span></span>
            <span className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              {studentViewCourseDetails?.primaryLanguage}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              {studentViewCourseDetails?.students?.length} {studentViewCourseDetails?.students?.length <= 1 ? "student" : "students"}
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" />
              {studentViewCourseDetails?.curriculum?.length} lectures
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col md:flex-row gap-8">

        {/* Left */}
        <main className="flex-1 min-w-0 space-y-8">

          {/* What you'll learn */}
          <section className="border border-zinc-800 rounded-xl p-6 bg-zinc-900">
            <h2 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">What you'll learn</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {studentViewCourseDetails?.objectives?.split(",").map((objective, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-zinc-300">{objective.trim()}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Description */}
          <section>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">About this course</h2>
            <p className="text-sm text-zinc-400 leading-relaxed">{studentViewCourseDetails?.description}</p>
          </section>

          {/* Curriculum */}
          <section>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Course curriculum</h2>
            <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900">
              {studentViewCourseDetails?.curriculum?.map((curriculumItem, index) => (
                <div
                  key={index}
                  onClick={curriculumItem?.freePreview ? () => handleSetFreePreview(curriculumItem) : null}
                  className={`flex items-center gap-3 px-5 py-3.5 border-b border-zinc-800 last:border-0 transition-colors
                    ${curriculumItem?.freePreview
                      ? "cursor-pointer hover:bg-zinc-800"
                      : "cursor-not-allowed opacity-40"}`}
                >
                  {curriculumItem?.freePreview ? (
                    <PlayCircle className="h-4 w-4 text-zinc-300 flex-shrink-0" />
                  ) : (
                    <Lock className="h-4 w-4 text-zinc-600 flex-shrink-0" />
                  )}
                  <span className="text-sm text-zinc-300">{curriculumItem?.title}</span>
                  {curriculumItem?.freePreview && (
                    <span className="ml-auto text-[10px] text-zinc-500 border border-zinc-700 px-2 py-0.5 rounded-full">
                      Preview
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* Sticky sidebar */}
        <aside className="w-full md:w-72 flex-shrink-0">
          <div className="sticky top-20 border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900">
            <div className="aspect-video bg-zinc-800">
              <VideoPlayer
                url={
                  getIndexOfFreePreviewUrl !== -1
                    ? studentViewCourseDetails?.curriculum[getIndexOfFreePreviewUrl].videoUrl
                    : ""
                }
                width="100%"
                height="100%"
              />
            </div>
            <div className="p-5">
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-2xl font-bold text-white">${studentViewCourseDetails?.pricing}</span>
              </div>
              <button
                onClick={handleCreatePayment}
                className="w-full bg-white text-zinc-950 hover:bg-zinc-100 rounded-lg py-2.5 text-sm font-semibold transition-colors"
              >
                Enroll now
              </button>
              <p className="text-xs text-zinc-600 text-center mt-2.5">30-day money-back guarantee</p>
              <div className="mt-4 pt-4 border-t border-zinc-800 space-y-2">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <BookOpen className="w-3.5 h-3.5" /> {studentViewCourseDetails?.curriculum?.length} lectures
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Globe className="w-3.5 h-3.5" /> {studentViewCourseDetails?.primaryLanguage}
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Users className="w-3.5 h-3.5" /> {studentViewCourseDetails?.students?.length} enrolled
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Preview dialog */}
      <Dialog
        open={showFreePreviewDialog}
        onOpenChange={() => {
          setShowFreePreviewDialog(false);
          setDisplayCurrentVideoFreePreview(null);
        }}
      >
        <DialogContent className="w-[700px] rounded-xl bg-zinc-900 border border-zinc-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold text-white">Free preview</DialogTitle>
          </DialogHeader>
          <div className="rounded-lg overflow-hidden bg-zinc-800 aspect-video">
            <VideoPlayer url={displayCurrentVideoFreePreview} width="100%" height="100%" />
          </div>
          <div className="space-y-1 pt-1">
            {studentViewCourseDetails?.curriculum
              ?.filter((item) => item.freePreview)
              .map((filteredItem, index) => (
                <p
                  key={index}
                  onClick={() => handleSetFreePreview(filteredItem)}
                  className="flex items-center gap-2 text-sm text-zinc-400 cursor-pointer hover:text-white py-1.5 px-2 rounded-lg hover:bg-zinc-800 transition-colors"
                >
                  <PlayCircle className="w-4 h-4 flex-shrink-0" />
                  {filteredItem?.title}
                </p>
              ))}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" size="sm" className="text-sm border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white">
                Close
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default StudentViewCourseDetailsPage;