'use client';
import { useAuth } from '@/components/auth/auth-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { updateUserAction } from '../actions/user';
import { Loader2 } from 'lucide-react';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  farmSize: z.coerce.number().min(0.1, 'Farm size must be positive'),
  state: z.string().min(2, 'State is required'),
  district: z.string().min(2, 'District is required'),
  soilType: z.string().min(2, 'Soil type is required'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;
const soilTypes = ["Sandy", "Clay", "Loamy", "Silty", "Peaty", "Chalky"];

export default function ProfilePage() {
    const { user, userData } = useAuth();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: { name: '', farmSize: 1, state: '', district: '', soilType: '' },
    });

    useEffect(() => {
        if (userData) {
            form.reset({
                name: userData.name,
                farmSize: userData.farmSize,
                state: userData.state,
                district: userData.district,
                soilType: userData.soilType,
            });
        }
    }, [userData, form]);

    async function onSubmit(values: ProfileFormValues) {
        if (!user) return;
        setIsLoading(true);
        try {
            const result = await updateUserAction(user.uid, values);
            if (result.type === 'success') {
                toast({ title: 'Profile Updated', description: 'Your information has been saved.' });
            } else {
                throw new Error(result.message);
            }
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Update Failed', description: error.message });
        } finally {
            setIsLoading(false);
        }
    }

    if (!userData) {
        return <div>Loading profile...</div>
    }

    return (
        <div className="container mx-auto max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">User Profile</CardTitle>
                    <CardDescription>Manage your personal and farm information.</CardDescription>
                </CardHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className="space-y-6">
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                            )} />

                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="farmSize" render={({ field }) => (
                                    <FormItem><FormLabel>Farm Size (ha)</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField control={form.control} name="soilType" render={({ field }) => (
                                    <FormItem><FormLabel>Soil Type</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl><SelectTrigger><SelectValue placeholder="Select soil" /></SelectTrigger></FormControl>
                                        <SelectContent>{soilTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}</SelectContent>
                                    </Select>
                                    <FormMessage /></FormItem>
                                )} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="state" render={({ field }) => (
                                    <FormItem><FormLabel>State</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField control={form.control} name="district" render={({ field }) => (
                                    <FormItem><FormLabel>District</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" disabled={isLoading} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Changes
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    );
}
