import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Header from "@/components/molecules/header";
import LoginForm from "./login-form";

export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full bg-background flex justify-center items-center">
      <Card className="desktopL:w-1/3 mobileL:w-2/3">
        <CardHeader className="flex flex-row gap-4 justify-center items-center">
          <Header></Header>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
