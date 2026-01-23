'use client';

import { SubmitHandler, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import InputField from "@/components/forms/InputField";
import FooterLink from "@/components/forms/FooterLink";

// You can move this interface to your @/types/index.d.ts file if preferred
interface SignInFormData {
    email: string;
    password: string;
}

const SignIn = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<SignInFormData>({
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onBlur'
    });

    const onSubmit: SubmitHandler<SignInFormData> = async (data) => {
        try {
            console.log("Login Data:", data);
            // Add your NextAuth/Auth.js signIn logic here
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <>
            <h1 className="form-title">Log In Your Account</h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                <InputField
                    name="email"
                    label="Email"
                    placeholder="Enter your email"
                    register={register}
                    error={errors.email}
                    // Using the same regex pattern as your SignUp page
                    validation={{
                        required: 'Email is required',
                        pattern: {
                            value: /^\w+@\w+$/,
                            message: "Invalid email address"
                        }
                    }}
                />

                <InputField
                    name="password"
                    label="Password"
                    placeholder="Enter a strong password"
                    type="password"
                    register={register}
                    error={errors.password}
                    validation={{ required: 'Password is required' }}
                />

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="yellow-btn w-full mt-5"
                >
                    {isSubmitting ? 'Logging in...' : 'Log In'}
                </Button>

                <FooterLink
                    text="Don't have an account?"
                    linkText="Sign Up"
                    href="/sign-up"
                />
            </form>
        </>
    );
};

export default SignIn;