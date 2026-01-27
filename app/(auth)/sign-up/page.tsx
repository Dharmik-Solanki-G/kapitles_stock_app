'use client';

import {SubmitHandler, useForm} from "react-hook-form";
import {Button} from "@/components/ui/button";
import InputField from "@/components/forms/InputField";
import SelectField from "@/components/forms/SelectField";
import {INVESTMENT_GOALS, PREFERRED_INDUSTRIES, RISK_TOLERANCE_OPTIONS} from "@/lib/constants";
import CountrySelectField from "@/components/forms/CountrySelectField";
import FooterLink from "@/components/forms/FooterLink";
import {signUpWithEmail} from "@/lib/actions/auth.actions";
import {useRouter} from "next/navigation";
import {toast} from "sonner";



const SignUp = () => {

    const router = useRouter();

    const {
        register,
        handleSubmit,
        control,
        formState: {errors, isSubmitting},
    } = useForm<SignUpFormData>({
        defaultValues: {
            fullName: '',
            email: '',
            password: '',
            country: 'US',
            investmentGoals: 'Growth',
            riskTolerance: 'Medium',
            preferredIndustry: 'Technology'
        },
        mode: 'onBlur'
    })

    const onSubmit: SubmitHandler<SignUpFormData> = async (data) => {
        try {
            console.log("Submitting data...", data); // 1. Check if button click works

            const result = await signUpWithEmail(data);
            console.log("Server Response:", result); // 2. Check what the server sent back

            if (result?.success) {
                toast.success("Account created successfully!");
                router.push("/");
            } else {
                // 3. THIS WAS MISSING: Handle the failure case!
                toast.error("Sign up failed", {
                    description: result?.error || "An unknown error occurred on the server.",
                });
            }

        } catch (e) {
            console.error("Submission Error:", e);
            toast.error('Sign up failed.', {
                description: e instanceof Error ? e.message : 'Failed to create an account',
            });
        }
    }

    return (
        <>
            <h1 className="form-title">Sign up & Personalize</h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <InputField
                    name="fullName"
                    label="Full Name"
                    placeholder="John Doe"
                    register={register}
                    error={errors.fullName}
                    validation={{ required: 'Full name is required', minLength: 2}}
                />
                <InputField
                    name="email"
                    label="Email"
                    placeholder="Enter your email"
                    register={register}
                    error={errors.email}
                    validation={{
                        required: 'Full email is required',
                        pattern: {
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                            message: "Invalid email address"
                        }
                    }}
                />
                <InputField
                    name="password"
                    label="Password"
                    type="password"
                    placeholder="Enter your password"
                    register={register}
                    error={errors.password}
                    validation={{ required: 'Password is required', minLength: 8 }}
                />

                <CountrySelectField
                    name="country"
                    label="Country of Residence"
                    helperText="Helps us show market data and news relevant to you."
                    control={control}
                    error={errors.country}
                />

                <SelectField
                    name="investmentGoals"
                    label="Investment Goals"
                    placeholder="Select your investment goal"
                    options={INVESTMENT_GOALS}
                    control={control}
                    error={errors.investmentGoals}
                    required
                />

                <SelectField
                    name="riskTolerance"
                    label="Risk Tolerance"
                    placeholder="Select your risk Tolerance"
                    options={RISK_TOLERANCE_OPTIONS}
                    control={control}
                    error={errors.riskTolerance}
                    required
                />

                <SelectField
                    name="preferredIndustry"
                    label="Preferred Industry"
                    placeholder="Select your preferred Industry"
                    options={PREFERRED_INDUSTRIES}
                    control={control}
                    error={errors.preferredIndustry}
                    required
                />

                <Button type="submit" disabled={isSubmitting} className="yellow-btn w-full mt-5">
                    {isSubmitting ? 'Creating account' : 'Start your Investment Journey'}
                </Button>
                <FooterLink text="Alrady have an account" linkText="Sign in" href="/sign-in"/>
            </form>
        </>
    )
}
export default SignUp;