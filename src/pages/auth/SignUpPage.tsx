import { ChangeEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { CircleRounded, CheckRounded } from '@mui/icons-material';
import clsx from "clsx";

import AuthBasePage from "./AuthBasePage";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { Pages, pageIDs } from "../../constants/pages";
import WavingMascotImg from "../../assets/teacup mascots/waving-teacup-looking-straight-on.webp";

type SignUpPageProps = {
    onNavigate: (path: string) => void;
};

export default function SignUpPage({ onNavigate }: SignUpPageProps) {
    const [emailInputLeft, setEmailInputLeft] = useState(false);
    const [email, setEmail] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [displayName, setDisplayName] = useState<string>("");
    const [passwordInputTouched, setPasswordInputTouched] = useState(false);
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    const [submitClicked, setSubmitClicked] = useState(false);

    const handleEmailInputLeft = () => {
        if (email.length > 0) {
            setEmailInputLeft(true);
        }
    };

    const handlePasswordChanged = (e: ChangeEvent<HTMLInputElement>) => {
        setPasswordInputTouched(true);
        setPassword(e.target.value);
    };

    const circleRoundedClass = "text-moroccan-brown size-2!";
    const checkRoundedClass = "text-gyokuro-green size-4!";
    const liRequirementBaseClass = "flex items-center";
    const liRequirementUnmetClass = "text-moroccan-brown gap-3 ml-7";
    const liRequirementMetClass = "text-gyokuro-green gap-2 ml-6";

    const emailValid =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const showEmailError = (!emailValid) && (emailInputLeft || submitClicked);

    const passwordRequirements = {
        isMinLength: password.length >= 8,
        hasUppercaseLetter: /[A-Z]/.test(password),
        hasLowercaseLetter: /[a-z]/.test(password),
        hasNumber: /[0-9]/.test(password),
        hasSymbol: /[^A-Za-z0-9]/.test(password),
        hasNoSpaces: !/\s/.test(password),
    };
    const passwordValid = Object.values(passwordRequirements).every(Boolean);

    const signUpEnabled = emailValid && passwordValid;

    return (
        <AuthBasePage 
            title = "Sign up" 
            titleRightImage={<img src={WavingMascotImg} alt="Teacup with hardhat" width={135} height={150} className="w-33.75 h-37.5"/>}
            onNavigate={onNavigate}
        >

            <p className="text--body">
                Email
            </p>

            <div className="flex flex-col gap-1">
                <Input
                    data-testid="username-email-input"
                    className="h-10 mt-1 w-full resize-none overflow-auto"
                    maxLength={30}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={handleEmailInputLeft}
                    value={email}
                />

                {
                    showEmailError && 

                    <p className="text--helper text-red-700 mt-1">
                        Please enter a valid email address.
                    </p>
                }
            </div>

            <p className="text--body mt-5">
                Username
            </p>

            <div className="flex flex-col gap-1">
                <Input
                    data-testid="username-email-input"
                    className="h-10 mt-1 w-full resize-none overflow-auto"
                    maxLength={30}
                    onChange={(e) => setUsername(e.target.value)}
                    value={username}
                />

                <p className="text--helper mt-1">
                    3-30 characters. Letters, numbers, underscores, and hyphens are allowed.
                </p>
            </div>

            <p className="text--body mt-5">
                Display name
            </p>

            <div className="flex flex-col gap-1">
                <Input
                    data-testid="username-email-input"
                    className="h-10 mt-1 w-full resize-none overflow-auto"
                    maxLength={30}
                    onChange={(e) => setDisplayName(e.target.value)}
                    value={displayName}
                />

                <p className="text--helper mt-1">
                    1-30 characters. Letters, numbers, spaces, underscores, hyphens, and apostrophes are allowed.
                </p>
            </div>

            <p className="text--body mt-5">
                Password
            </p>

            <div className="flex flex-col gap-1">
                <PasswordInput
                    data-testid="password-input"
                    className="h-10 mt-1 w-full resize-none"
                    maxLength={30}
                    onChange={handlePasswordChanged}
                    value={password}
                />

                {
                    passwordInputTouched 
                
                    &&

                    <>
                        <p className="text--helper mt-1">
                            Your password must include the following at minimum and contain no spaces:
                        </p>

                        <ul className="text--helper space-y-1">
                            <li 
                                className={`
                                    ${liRequirementBaseClass} 
                                    ${passwordRequirements.isMinLength ? liRequirementMetClass : liRequirementUnmetClass}
                                `}
                            >
                                {
                                    passwordRequirements.isMinLength ? 
                                    <CheckRounded className={checkRoundedClass}/> : 
                                    <CircleRounded className={circleRoundedClass}/>
                                }
                                <span>8+ characters</span>
                            </li>
                                
                            <li 
                                className={`
                                    ${liRequirementBaseClass} 
                                    ${passwordRequirements.hasUppercaseLetter ? liRequirementMetClass : liRequirementUnmetClass}
                                `}
                            >
                                {
                                    passwordRequirements.hasUppercaseLetter ? 
                                    <CheckRounded className={checkRoundedClass}/> : 
                                    <CircleRounded className={circleRoundedClass}/>
                                }
                                <span>An uppercase letter</span>
                            </li>
                                
                            <li 
                                className={`
                                    ${liRequirementBaseClass} 
                                    ${passwordRequirements.hasLowercaseLetter ? liRequirementMetClass : liRequirementUnmetClass}
                                `}
                            >
                                {
                                    passwordRequirements.hasLowercaseLetter ? 
                                    <CheckRounded className={checkRoundedClass}/> : 
                                    <CircleRounded className={circleRoundedClass}/>
                                }
                                <span>A lowercase letter</span>
                            </li>
                                
                            <li 
                                className={`
                                    ${liRequirementBaseClass} 
                                    ${passwordRequirements.hasNumber ? liRequirementMetClass : liRequirementUnmetClass}
                                `}
                            >
                                {
                                    passwordRequirements.hasNumber ? 
                                    <CheckRounded className={checkRoundedClass}/> : 
                                    <CircleRounded className={circleRoundedClass}/>
                                }
                                <span>A number</span>
                            </li>

                            <li 
                                className={`
                                    ${liRequirementBaseClass} 
                                    ${passwordRequirements.hasSymbol ? liRequirementMetClass : liRequirementUnmetClass}
                                `}
                            >
                                {
                                    passwordRequirements.hasSymbol ? 
                                    <CheckRounded className={checkRoundedClass}/> : 
                                    <CircleRounded className={circleRoundedClass}/>
                                }
                                <span>A symbol</span>
                            </li>
                        </ul>
                    </>

                }
            </div>

            <p className="text--body mt-5">
                Confirm password
            </p>

            <div className="flex flex-col gap-1">
                <PasswordInput
                    data-testid="password-input"
                    className="h-10 mt-1 w-full resize-none"
                    maxLength={30}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    value={confirmPassword}
                />

                {/* <small data-testid={`char-counter-${String(userTeaProfileNotesField)}`} className="text--small text-right opacity-70">
                    {maxChars - notes[userTeaProfileNotesField].length} characters left
                </small> */}
            </div>

            <button
                className={"auth-btn mt-10"}
                disabled={!signUpEnabled}
                onClick={()=>{}}
            >
                Sign up
            </button>

            <p className="text--small mt-10">
                Already have an account? &nbsp;
                
                <Link 
                    className="link" 
                    to={Pages[pageIDs.logIn].path}
                    
                >
                    Click here to sign in.
                </Link> 
            </p>

        </AuthBasePage>
    );
}