import React, { useState } from "react";
import { Input, Select, SelectItem, Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import * as zod from "zod"
import { path } from "framer-motion/client";
import {AuthRegisterApi} from "../Services/AuthApi";
import { zodResolver } from "@hookform/resolvers/zod/src/zod.js";
import { useNavigate , Link} from "react-router-dom";
import { schema } from "../assets/RegisterSchema";


export default function Register() {
  const [loading, setLoading] = useState(false)
  const [apierror, setApiError] = useState(null)
  let {
    register,
    handleSubmit,
    formState: { errors,touchedFields },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver:zodResolver(schema),
    mode:"onBlur",
    reValidateMode:"onBlur"
  });
  // console.log(errors);

  const navigate = useNavigate();
  async function sendData(userData) {
    setLoading(true);
    let res =await AuthRegisterApi(userData);
    if (res.message=="success") {
      navigate("/login");
      setApiError(null);
    }else{
      setApiError(res.error)
    }
    setLoading(false);
    
  }
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 py-12">
      <div className="w-full max-w-xl bg-white/90 backdrop-blur-md py-10 px-8 shadow-2xl rounded-2xl border border-gray-100">
        <div className="flex flex-col gap-2 items-center mb-8">
           <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
            <span className="text-white font-bold text-2xl">L</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>
          <p className="text-gray-500 text-sm">Join our community and start sharing</p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit(sendData)}>
          <Input
            variant="bordered"
            color="primary"
            label="Full Name"
            type="text"
            isInvalid={Boolean(errors.name && touchedFields.name)}
            errorMessage={errors.name?.message}
            {...register("name")}
          />
          
          <Input
            variant="bordered"
            color="primary"
            label="Email Address"
            type="email"
            isInvalid={Boolean(errors.email && touchedFields.email)}
            errorMessage={errors.email?.message}
            {...register("email")}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              variant="bordered"
              color="primary"
              label="Password"
              type="password"
              isInvalid={Boolean(errors.password && touchedFields.password)}
              errorMessage={errors.password?.message}
              {...register("password")}
            />
            <Input
              variant="bordered"
              color="primary"
              label="Confirm Password"
              type="password"
              isInvalid={Boolean(errors.rePassword && touchedFields.rePassword)}
              errorMessage={errors.rePassword?.message}
              {...register("rePassword")}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              variant="bordered"
              color="primary"
              label="Date of Birth"
              type="date"
              isInvalid={Boolean(errors.dateOfBirth && touchedFields.dateOfBirth)}
              errorMessage={errors.dateOfBirth?.message}
              {...register("dateOfBirth")}
            />
            <Select
              variant="bordered"
              color="primary"
              label="Gender"
              isInvalid={Boolean(errors.gender && touchedFields.gender)}
              errorMessage={errors.gender?.message}
              {...register("gender")}
            >
              <SelectItem key="male" value="male">Male</SelectItem>
              <SelectItem key="female" value="female">Female</SelectItem>
            </Select>
          </div>

          <Button 
            color="primary" 
            size="lg" 
            className="w-full font-bold mt-4" 
            isLoading={loading} 
            isDisabled={loading} 
            type="submit"
          >
            Create Account
          </Button>

          {apierror && (
            <div className="bg-danger-50 text-danger p-3 rounded-lg text-center text-sm font-medium border border-danger-100">
              {apierror}
            </div>
          )}

          <div className="text-center text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-bold hover:underline">
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

