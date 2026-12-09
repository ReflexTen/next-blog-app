import { GoogleButton } from '@/components/GoogleButton'
import SignInForm from '@/components/SignInForm'

const SignIn = () => {
    return (
        <div>
            <h1>
                SignIn
            </h1>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <GoogleButton />
                <>or</>
                <SignInForm />
            </div>
        </div>
    )
}

export default SignIn