import { Button, Input } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { de } from "zod/locales";
import * as zod from "zod";
import { schema } from "../assets/LoginSchema";
import { AuthLoginApi } from "../Services/AuthApi";
import { AuthContext } from "../Context/AuthContext";

export default function Login() {
  const [isloading, setIsLoading] = useState(false)
  const [isApiTrue, setIsApiTrue] = useState(false)
  const{isLogged, setIsLogged} = useContext(AuthContext)
    const navigate = useNavigate();
  let {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
    reValidateMode: "onBlur",
  });
  async function getData(userData) {
    console.log("helllllo");
    setIsLoading(true)
    let res = await AuthLoginApi(userData);
    if (res.message == "success") {
      localStorage.setItem('token', res.token);
      setIsLogged(true);
      console.log("login here");
      
      setIsApiTrue(true)
      navigate('/');
    }else{
      setIsLogged(null)
      setIsApiTrue(res.error)
    }
    setIsLoading(false)
  }
  return (
    <div className="flex items-center justify-center min-h-[calc(100-64px)] p-4">
      <div className="w-full max-w-md py-10 px-8 shadow-2xl rounded-2xl flex flex-col gap-6 bg-white/90 backdrop-blur-md border border-gray-100">
        <div className="flex flex-col gap-2 items-center mb-4">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
            <span className="text-white font-bold text-2xl">L</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 text-sm">Sign in to stay connected</p>
        </div>
        
        <form className="flex flex-col gap-5" onSubmit={handleSubmit(getData)}>
          <Input
            label="Email"
            type="email"
            variant="bordered"
            color="primary"
            isInvalid={Boolean(errors.email && touchedFields.email)}
            errorMessage={errors.email?.message}
            {...register("email")}
            className="w-full"
          />
          <Input 
            label="Password" 
            type="password" 
            variant="bordered"
            color="primary"
            isInvalid={Boolean(errors.password && touchedFields.password)}
            errorMessage={errors.password?.message}
            {...register("password")}
            className="w-full"
           />
          
          <Button 
            color="primary" 
            size="lg"
            className="w-full font-bold mt-2"
            isLoading={isloading} 
            isDisabled={isloading} 
            type="submit"
          >
            Sign In
          </Button>
          
          {isApiTrue && (
            <div className="bg-danger-50 text-danger p-3 rounded-lg text-center text-sm font-medium border border-danger-100">
              {isApiTrue}
            </div>
          )}
          
          <div className="text-center text-gray-600 mt-2">
            Don't have an account?{" "}
            <Link to="/register" className="text-primary font-bold hover:underline transition-all">
              Create one
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

