import { GoogleButton } from '@/components/GoogleButton'
import SignInForm from '@/components/SignInForm'

const SignIn = () => {
    return (
        <div>
            <h1>
                SignIn
            </h1>
            <GoogleButton />
            <>or</>
            <SignInForm />
        </div>
    )
}

export default SignIn