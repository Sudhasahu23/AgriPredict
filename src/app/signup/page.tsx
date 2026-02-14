"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Leaf } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  farmSize: z.coerce.number().min(0.1),
  state: z.string().min(2),
  district: z.string().min(2),
  soilType: z.string().min(2),
});

type SignupFormValues = z.infer<typeof signupSchema>;

const soilTypes = ["Sandy","Clay","Loamy","Silty","Peaty","Chalky"];

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const loginBgImage = PlaceHolderImages.find(img => img.id === "login-background");

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      farmSize: 1,
      state: "",
      district: "",
      soilType: "",
    },
  });

  async function onSubmit(data: SignupFormValues) {
    try {
      // Create auth user
      const userCred = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      // Save extra info in Firestore
      await setDoc(doc(db, "users", userCred.user.uid), {
        uid: userCred.user.uid,
        name: data.name,
        email: data.email,
        farmSize: data.farmSize,
        state: data.state,
        district: data.district,
        soilType: data.soilType,
        createdAt: new Date(),
      });

      toast({
        title: "Success 🎉",
        description: "Account created!",
      });

      router.push("/login");

    } catch (error: any) {
      toast({
        title: "Signup Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  }

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <Card className="mx-auto max-w-sm w-full">
          <CardHeader className="text-center">
            <div className="mx-auto p-2 bg-primary rounded-lg">
              <Leaf className="h-8 w-8 text-primary-foreground"/>
            </div>
            <CardTitle>Create an Account</CardTitle>
            <CardDescription>Start with AgriPredict</CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl><Input {...field}/></FormControl>
                    <FormMessage/>
                  </FormItem>
                )}/>

                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl><Input {...field}/></FormControl>
                    <FormMessage/>
                  </FormItem>
                )}/>

                <FormField control={form.control} name="password" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl><Input type="password" {...field}/></FormControl>
                    <FormMessage/>
                  </FormItem>
                )}/>

                <FormField control={form.control} name="farmSize" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Farm Size</FormLabel>
                    <FormControl><Input type="number" step="0.1" {...field}/></FormControl>
                    <FormMessage/>
                  </FormItem>
                )}/>

                <FormField control={form.control} name="soilType" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Soil Type</FormLabel>
                    <Select onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select soil"/></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {soilTypes.map(s => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage/>
                  </FormItem>
                )}/>

                <FormField control={form.control} name="state" render={({ field }) => (
                  <FormItem>
                    <FormLabel>State</FormLabel>
                    <FormControl><Input {...field}/></FormControl>
                    <FormMessage/>
                  </FormItem>
                )}/>

                <FormField control={form.control} name="district" render={({ field }) => (
                  <FormItem>
                    <FormLabel>District</FormLabel>
                    <FormControl><Input {...field}/></FormControl>
                    <FormMessage/>
                  </FormItem>
                )}/>

                <Button type="submit" className="w-full">
                  Create account
                </Button>

              </form>
            </Form>

            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <Link href="/login" className="underline">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="hidden lg:block relative">
        {loginBgImage && (
          <Image
            src={loginBgImage.imageUrl}
            alt=""
            fill
            className="object-cover"
          />
        )}
      </div>
    </div>
  );
}
