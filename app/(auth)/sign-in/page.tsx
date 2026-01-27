'use client';

import { SubmitHandler, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import InputField from "@/components/forms/InputField";
import FooterLink from "@/components/forms/FooterLink";
import { signInWithEmail } from "@/lib/actions/auth.actions"; // Import the action
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// Define interface locally or import from types
interface SignInFormData {
    email: string;
    password: string;
}

const SignIn = () => {
    const router = useRouter();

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
            // 1. Call the Server Action
            const result = await signInWithEmail(data);

            if (result?.success) {
                toast.success("Login successful!");
                router.push("/"); // Redirect to dashboard
            } else {
                toast.error("Login failed", {
                    description: result?.error || "Invalid credentials",
                });
            }
        } catch (e) {
            console.error(e);
            toast.error("An unexpected error occurred.");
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
                    // FIX: Updated Regex to accept domains like .com, .in, etc.
                    validation={{
                        required: 'Email is required',
                        pattern: {
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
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