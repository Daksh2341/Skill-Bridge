import CommonForm from "@/components/common-form";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { signInFormControls, signUpFormControls } from "@/config";
import { AuthContext } from "@/context/auth-context";
import { BookOpen } from "lucide-react";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";

function AuthPage() {
  const [activeTab, setActiveTab] = useState("signin");
  const {
    signInFormData, setSignInFormData,
    signUpFormData, setSignUpFormData,
    handleRegisterUser, handleLoginUser,
  } = useContext(AuthContext);

  function handleTabChange(value) { setActiveTab(value); }

  function checkIfSignInFormIsValid() {
    return signInFormData && signInFormData.userEmail !== "" && signInFormData.password !== "";
  }

  function checkIfSignUpFormIsValid() {
    return signUpFormData && signUpFormData.userName !== "" && signUpFormData.userEmail !== "" && signUpFormData.password !== "";
  }

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950">
      <header className="px-6 h-14 flex items-center border-b border-zinc-800">
        <Link to={"/"} className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center">
            <BookOpen className="h-3.5 w-3.5 text-black" />
          </div>
          <span className="font-semibold text-[15px] tracking-tight text-white">SkillBridge</span>
        </Link>
      </header>

      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <div className="text-center mb-7">
            <h1 className="text-2xl font-semibold text-white">
              {activeTab === "signin" ? "Welcome back" : "Create an account"}
            </h1>
            <p className="text-sm text-zinc-500 mt-1.5">
              {activeTab === "signin" ? "Sign in to continue learning" : "Start your learning journey today"}
            </p>
          </div>

          <Tabs value={activeTab} defaultValue="signin" onValueChange={handleTabChange} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-5 bg-zinc-900 border border-zinc-800 rounded-lg p-1">
              <TabsTrigger value="signin" className="rounded-md text-sm data-[state=active]:bg-zinc-700 data-[state=active]:text-white data-[state=inactive]:text-zinc-500 data-[state=inactive]:bg-transparent">
                Sign in
              </TabsTrigger>
              <TabsTrigger value="signup" className="rounded-md text-sm data-[state=active]:bg-zinc-700 data-[state=active]:text-white data-[state=inactive]:text-zinc-500 data-[state=inactive]:bg-transparent">
                Sign up
              </TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <Card className="border border-zinc-800 bg-zinc-900 rounded-xl shadow-none">
                <CardContent className="p-6">
                  <CommonForm
                    formControls={signInFormControls}
                    buttonText={"Sign in"}
                    formData={signInFormData}
                    setFormData={setSignInFormData}
                    isButtonDisabled={!checkIfSignInFormIsValid()}
                    handleSubmit={handleLoginUser}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="signup">
              <Card className="border border-zinc-800 bg-zinc-900 rounded-xl shadow-none">
                <CardContent className="p-6">
                  <CommonForm
                    formControls={signUpFormControls}
                    buttonText={"Create account"}
                    formData={signUpFormData}
                    setFormData={setSignUpFormData}
                    isButtonDisabled={!checkIfSignUpFormIsValid()}
                    handleSubmit={handleRegisterUser}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;