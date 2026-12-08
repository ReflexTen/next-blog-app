'use client'

import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { SubmitEventHandler } from "react"


const SignInForm = () => {

    const router = useRouter()

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        const res = await signIn('credentials', {
            email: formData.get('email'),
            password: formData.get('password'),
            redirect: false
        })

        console.log(res);


        if (res && !res.error) {
            router.push('profile')
        }
    }

    return (
        <form onSubmit={handleSubmit} className="login-form">
            <input type='email' name='email' required />
            <input type='password' name='password' required />
            <button type="submit">SignIn</button>
        </form>
    )
}

export default SignInForm