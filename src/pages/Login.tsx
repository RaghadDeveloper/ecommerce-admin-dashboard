import Heading from "../components/Heading";
import LoginForm from "../features/auth/components/LoginForm";
import AuthLayout from "../layouts/AuthLayout";

const Login = () => {
  return (
    <AuthLayout>
      <Heading as="h3">Login</Heading>
      <LoginForm />
    </AuthLayout>
  );
};

export default Login;
