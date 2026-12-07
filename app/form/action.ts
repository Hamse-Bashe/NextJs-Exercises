
type FormState = {
    emailMessage?: string;
    emailError?: string;
    passwordError?: string;
    fullnameMessage?: string;
}

export async function validation(prevState: FormState,formData:FormData): Promise<FormState> {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const fullname = `${firstName} ${lastName}!`

    if(!email || email.trim() === ""){
        return { emailMessage: "", emailError: "Email is required" }
    }

    if(!password || password.trim() === "" || password.length < 6){
        return { passwordError: "Password must be at least 6 characters" }
    }
    
    if(firstName.trim() === "" && lastName.trim() === ""){
        return { fullnameMessage: "" }
    }
    
    return { emailMessage: "Thanks for submitting!", fullnameMessage: `Welcome, ${fullname}`}
}