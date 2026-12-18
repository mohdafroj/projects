import { useState, useEffect, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, LockKeyhole, RefreshCw } from "lucide-react";
import { useAppDispatch } from "@/app/hooks";
import { setSession } from "@/features/auth/slices/auth-slice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { captchaRequest, CaptchaResponse, LoginPayload, loginRequest, profileRequest } from "../services/auth-api";

// Demo-only credentials. Replace with loginRequest() and your FastAPI contract.
export function SignInPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginPayload>({ username: "admin", password: "admin123", captcha_id: "", captcha_code: "" });
  const [captchaData, setCaptchaData] = useState<CaptchaResponse>({ img: "", id: "" });
  const [isLoadingCaptcha, setIsLoadingCaptcha] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    handleCaptchaChange();
  }, []);
  const handleCaptchaChange = async () => {
    setIsLoadingCaptcha(true);
    try {
      const captchaValue: any = await captchaRequest();
      setCaptchaData(captchaValue);
      setFormData({ ...formData, captcha_id: captchaValue.id });
    } catch (error: any) {
      setError(error.message || "Failed to load captcha");
    } finally {
      setIsLoadingCaptcha(false);
    }
    return true;
  };

  const handleMyProfile = () => {
    setIsLoggingIn(true);
    profileRequest().then((data) => {
      console.log("Profile data:", data);
      return;
      dispatch(setSession({
        accessToken: null,
        user: {
          id: "usr_demo_001",
          fullName: "Alex Morgan",
          email: "admin@example.com",
          roles: ["Administrator"],
          permissions: ["dashboard:read", "employees:read", "employees:write"],
        },
      }));
      navigate("/dashboard");
    }).catch((error) => {
      setError(error.message || "Login failed.");
    }).finally(() => {
      setIsLoggingIn(false);
    });
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    setError("");
    event.preventDefault();
    if (!formData.username) {
      setError("Enter a valid username.");
      return;
    } else if (!formData.password) {
      setError("Enter a valid password.");
      return;
    } else if (!formData.captcha_code) {
      setError("Enter the captcha value.");
      return;
    } else if (formData.password !== "admin123") {
      setError("Invalid username or password.");
      return;
    }
    setIsLoggingIn(true);
    // Implement your actual login logic here, e.g., call loginRequest(formData) and handle the response.
    loginRequest(formData).then((data) => {
      console.log("Login successful:", data);
      handleMyProfile();
    }).catch((error) => {
      setError(error.message || "Login failed.");
    }).finally(() => {
      setIsLoggingIn(false);
    });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-white p-8 shadow-2xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-3 text-white"><Building2 size={24} /></div>
          <div><h1 className="text-xl font-bold">Welcome back</h1><p className="text-sm text-slate-500">Management portal</p></div>
        </div>
        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <label className="block text-sm font-medium">Username
            <Input className="mt-1.5" type="text" value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} required />
          </label>
          <label className="block text-sm font-medium">Password
            <Input className="mt-1.5" type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
          </label>
          <label className="flex block text-sm font-medium items-center gap-2">
            <span>Captcha</span>
            <Input className="w-[40%] mt-1.5" type="text" placeholder="Enter captcha" value={formData.captcha_code} onChange={(e) => setFormData({ ...formData, captcha_code: e.target.value })} required />
            {isLoadingCaptcha ? (
              <label className="text-sm text-slate-500">Captcha loading...</label>
            ) : (<img src={captchaData.img} alt="Click to refresh" className="h-10 w-40 rounded-md cursor-pointer bg-gray-50 p-1" onClick={handleCaptchaChange} />)}
          </label>
          <p role="alert" className="h-6 text-sm text-red-600">{error}</p>
          <div className="flex items-center justify-between">
            <Button className="w-[45%] bg-blue-600 hover:bg-blue-700 text-white" variant={"outline"} type="submit" disabled={isLoggingIn}>
              {isLoggingIn ? "Signing in..." : <><LockKeyhole size={16} /> Sign in</>}
            </Button>
            <Button className="w-[45%] bg-red-600 hover:bg-red-700 text-white" type="reset" onClick={() => setFormData({ username: "", password: "", captcha_id: captchaData.id, captcha_code: "" })} >
              <><RefreshCw size={16} /> Reset</>
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
