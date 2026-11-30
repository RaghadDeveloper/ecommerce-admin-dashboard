import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { selectIsAuthenticated } from "../store/authSelector";
import { authStorage } from "../../../storage/authStorage";
import { setAccessToken } from "../store/authSlice";
import { useLogin } from "../hooks/useLogin";
import { handleFormErrors } from "../../../utils/handleFormErrors";
import { loginInputs } from "../constants/login-inputs";
import type { LoginPayload } from "../types";

import InputField from "../../../components/InputField";
import ErrorMessage from "../../../components/ErrorMessage";
import Button from "../../../components/Button";

const LoginForm = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { mutate: login, isPending } = useLogin();
  const { register, handleSubmit, formState, setError } =
    useForm<LoginPayload>();
  const { errors } = formState;

  useEffect(() => {
    if (isAuthenticated) navigate("/", { replace: true });
  }, [isAuthenticated, navigate]);

  const onSubmit = (data: LoginPayload) => {
    login(data, {
      onError: (error) => {
        handleFormErrors({ error, setError });
      },
      onSuccess: (response) => {
        const accessToken = response.data.data.access_token;
        authStorage.save(accessToken);
        dispatch(setAccessToken(accessToken));
      },
    });
  };

  return (
    <form
      className="flex flex-col gap-8 w-full"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col gap-4">
        {loginInputs.map((input) => (
          <InputField
            key={input.name}
            inputData={input}
            register={register}
            error={errors[input.name]?.message}
            disabled={isPending}
          />
        ))}
        {errors.root?.message && <ErrorMessage error={errors.root?.message} />}
      </div>

      <Button type="submit" variation="primary" disabled={isPending}>
        Log in
      </Button>
    </form>
  );
};

export default LoginForm;
