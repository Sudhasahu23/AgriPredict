'use server';

import { z } from 'zod';
import { adminDb } from '@/lib/firebase-admin';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  farmSize: z.coerce.number().min(0.1, 'Farm size is required'),
  state: z.string().min(2, 'State is required'),
  district: z.string().min(2, 'District is required'),
  soilType: z.string().min(2, 'Soil type is required'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export async function updateUserAction(
  uid: string,
  data: ProfileFormValues
): Promise<{ type: 'success'; message: string } | { type: 'error'; message: string }> {

  const validatedFields = profileSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      type: 'error',
      message: 'Invalid data provided.',
    };
  }

  try {
    const userRef = adminDb.collection('users').doc(uid);
    await userRef.update({
        ...validatedFields.data
    });
    return { type: 'success', message: 'Profile updated successfully.' };
  } catch (error: any) {
    console.error("Update User Error:", error);
    return { type: 'error', message: 'Failed to update profile.' };
  }
}
