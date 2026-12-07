"use client"

import { useActionState } from "react";
import { validation } from "./form/action";

const initialMessage = {
    emailMessage: "",
    emailError: "",
    passwordError: "",
    fullnameMessage: ""
}



export default function Home() {

  const [state, formAction] = useActionState(validation, initialMessage)

  return (
    <div className="flex mt-8 justify-center h-screen">
      <form action={formAction} className="flex flex-col gap-2">
        <label htmlFor="email">Email:</label>
        <input type="email" name="email" className="border-2 border-gray-300 p-2 rounded-md" />
        {
          state.emailMessage && (
            <p className="text-blue-600">{state.emailMessage}</p>
          )
        }

        {
          state.emailError && (
            <p className="text-red-600">{state.emailError}</p>
          )
        }
        <label htmlFor="password">Password:</label>
        <input type="password" name="password" className="border-2 border-gray-300 p-2 rounded-md" />

        {
          state.passwordError && (
            <p className="text-red-600">{state.passwordError}</p>
          )
        }

        <label htmlFor="firstName">First Name:</label>
        <input type="text" name="firstName" className="border-2 border-gray-300 p-2 rounded-md" />
        <label htmlFor="lastName">Last Name:</label>
        <input type="text" name="lastName" className="border-2 border-gray-300 p-2 rounded-md" />
        {
          state.fullnameMessage && (
            <p className="text-blue-600">{state.fullnameMessage}</p>
          )
        }

        <button className="p-2 bg-blue-500 text-white rounded-md">Submit</button>
        
      </form>
    </div>
  );
}
