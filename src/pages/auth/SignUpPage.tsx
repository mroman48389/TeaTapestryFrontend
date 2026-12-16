import { ChangeEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { CircleRounded, CheckRounded } from '@mui/icons-material';
import { Checkbox } from "@/components/ui/checkbox";

import AuthBasePage from "./AuthBasePage";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { Pages, pageIDs } from "../../constants/pages";
import { 
    getEmailValid, 
    getUsernameValid,
    getDisplayNameValid, 
    getPasswordRequirements, 
    getPasswordValid 
} from "@/utils/auth-utils";
import WavingMascotImg from "../../assets/teacup mascots/waving-teacup-looking-straight-on.webp";

type SignUpPageProps = {
    onNavigate: (path: string) => void;
};

export default function SignUpPage({ onNavigate }: SignUpPageProps) {
    const [emailInputLeft, setEmailInputLeft] = useState(false);
    const [email, setEmail] = useState("");

    const [usernameInputLeft, setUsernameInputLeft] = useState(false);
    const [username, setUsername] = useState("");

    const [useUsernameForDisplayName, setUseUsernameForDisplayName] = useState(true);

    const [displayNameInputLeft, setDisplayNameInputLeft] = useState(false)
    const [displayName, setDisplayName] = useState("");

    const [passwordInputTouched, setPasswordInputLeft] = useState(false);
    const [password, setPassword] = useState("");

    const [confirmPasswordInputLeft, setConfirmPasswordInputLeft] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState("");

    const [acceptsPrivacyPolicyAndTerms, setAcceptsPrivacyPolicyAndTerms] = useState(false);

    const [submitClicked, setSubmitClicked] = useState(false);

    const handleEmailInputLeft = () => {
        if (email.length > 0) {
            setEmailInputLeft(true);
        }
    };

    const handleUsernameInputLeft = () => {
        if (username.length > 0) {
            setUsernameInputLeft(true);
        }
    }

    const handleDisplayNameInputLeft = () => {
        if (displayName.length > 0) {
            setDisplayNameInputLeft(true);
        }
    };

    const handlePasswordChanged = (e: ChangeEvent<HTMLInputElement>) => {
        setPasswordInputLeft(true);
        setPassword(e.target.value);
    };

    const handleDConfirmPasswordInputLeft = () => {
        if (confirmPassword.length > 0) {
            setConfirmPasswordInputLeft(true);
        }
    };

    const circleRoundedClass = "text-moroccan-brown size-2!";
    const checkRoundedClass = "text-gyokuro-green size-4!";
    const liRequirementBaseClass = "flex items-center";
    const liRequirementUnmetClass = "text-moroccan-brown gap-3 ml-7";
    const liRequirementMetClass = "text-gyokuro-green gap-2 ml-6";

    const inputInvalidClass = "text-red-600";
    const inputNotesBaseClass = "text--helper mt-1";
    const inputLabelBaseClass = "text--body mt-5";

    const emailValid =  getEmailValid(email);
    const showEmailError = (!emailValid) && (emailInputLeft || submitClicked);

    const usernameValid = getUsernameValid(username);
    const showUsernameError = (!usernameValid) && (usernameInputLeft || submitClicked);

    const displayNameValid = getDisplayNameValid(displayName);
    const showDisplayNameError = (!displayNameValid) && (displayNameInputLeft || submitClicked);

    const passwordRequirements = getPasswordRequirements(password);
    const passwordValid = getPasswordValid(password)

    const confirmPasswordValid = (confirmPassword === password);
    const showConfirmPasswordError = (!confirmPasswordValid) && (confirmPasswordInputLeft || submitClicked);

    const signUpEnabled = 
        emailValid && 
        usernameValid && 
        (displayNameValid || useUsernameForDisplayName) && 
        passwordValid && 
        confirmPasswordValid &&
        acceptsPrivacyPolicyAndTerms;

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

                    <p                     
                        className={`
                            ${inputNotesBaseClass} 
                            ${(!emailValid) ? inputInvalidClass : ""}
                        `}
                    >
                        Please enter a valid email address.
                    </p>
                }
            </div>

            <p className={inputLabelBaseClass}>
                Username
            </p>

            <div className="flex flex-col gap-1">
                <Input
                    data-testid="username-email-input"
                    className="h-10 mt-1 w-full resize-none overflow-auto"
                    maxLength={30}
                    onChange={(e) => setUsername(e.target.value)}
                    onBlur={handleUsernameInputLeft}
                    value={username}
                />

                <p                     
                    className={`
                        ${inputNotesBaseClass} 
                        ${showUsernameError ? inputInvalidClass : ""}
                    `}
                >
                    3-30 characters. Letters, numbers, underscores, and hyphens are allowed.
                </p>
            </div>

            <div className="flex flex-col gap-1">
                <div className="mt-5 flex items-center space-x-2">
                    <Checkbox 
                        id="use-username-as-display-name" 
                        className="text--small" 
                        checked={useUsernameForDisplayName} 
                        onCheckedChange={checked => setUseUsernameForDisplayName(checked === true)}
                    />

                    <label
                        htmlFor="use-username-as-display-name"
                        className="text--small"
                    >
                        Use Username for Display name 
                    </label>
                </div> 

                <p className={inputNotesBaseClass}>
                    You can change this later under Profile Settings.
                </p>
            </div>

            <p 
                className={`
                    ${inputLabelBaseClass} 
                    ${useUsernameForDisplayName ? "text--helper-color" : ""}
                `}
            >
                Display name
            </p>

            <div className="flex flex-col gap-1">
                <Input
                    data-testid="username-email-input"
                    className="h-10 mt-1 w-full resize-none overflow-auto"
                    disabled={useUsernameForDisplayName}
                    maxLength={30}
                    onChange={(e) => setDisplayName(e.target.value)}
                    onBlur={handleDisplayNameInputLeft}
                    value={displayName}
                />

                <p 
                    className={`
                        ${inputNotesBaseClass} 
                        ${(showDisplayNameError && (!useUsernameForDisplayName)) ? inputInvalidClass : ""}
                    `}
                >
                    1-30 characters. Letters, numbers, spaces, underscores, hyphens, and apostrophes are allowed.
                </p>
            </div>

            <p className={inputLabelBaseClass}>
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
                                    ${passwordRequirements.isTargetLength ? liRequirementMetClass : liRequirementUnmetClass}
                                `}
                            >
                                {
                                    passwordRequirements.isTargetLength ? 
                                    <CheckRounded className={checkRoundedClass}/> : 
                                    <CircleRounded className={circleRoundedClass}/>
                                }
                                <span>8-128 characters</span>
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

            <p className={inputLabelBaseClass}>
                Confirm password
            </p>

            <div className="flex flex-col gap-1">
                <PasswordInput
                    data-testid="password-input"
                    className="h-10 mt-1 w-full resize-none"
                    maxLength={30}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onBlur={handleDConfirmPasswordInputLeft}
                    value={confirmPassword}
                />

                {
                    showConfirmPasswordError && 

                    <p 
                        className={`
                            ${inputNotesBaseClass} 
                            ${(!confirmPasswordValid) ? inputInvalidClass : ""}
                        `}
                    >
                        Passwords do not match.
                    </p>
                }
            </div>

            <div className="mt-5 flex items-center space-x-2">
                <Checkbox 
                    id="accepts-privacy-policy-and-terms-of-use" 
                    className="text--small" 
                    checked={acceptsPrivacyPolicyAndTerms} 
                    onCheckedChange={checked => setAcceptsPrivacyPolicyAndTerms(checked === true)}
                />

                <label
                    htmlFor="accepts-privacy-policy-and-terms-of-use"
                    className="text--small"
                >
                    I accept the&nbsp;

                    <Link 
                        className="link" 
                        to={Pages[pageIDs.privacyPolicy].path}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Privacy Policy
                    </Link> 

                    &nbsp;and&nbsp;
                    
                    <Link 
                        className="link" 
                        to={Pages[pageIDs.termsOfUse].path}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Terms of Use
                    </Link> 

                    .
                </label>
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