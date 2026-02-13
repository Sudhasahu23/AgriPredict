'use server';

import { z } from 'zod';
import { adminAuth, adminDb } from '@/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  farmSize: z.coerce.number().min(0.1, 'Farm size is required'),
  state: z.string().min(2, 'State is required'),
  district: z.string().min(2, 'District is required'),
  soilType: z.string().min(2, 'Soil type is required'),
});

export async function signupAction(prevState: any, formData: FormData) {
  const validatedFields = signupSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      type: 'error',
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please check your input.',
    };
  }

  const { email, password, name, farmSize, state, district, soilType } = validatedFields.data;

  try {
    const userRecord = await adminAuth.createUser({
      email,
      password,
      displayName: name,
    });
    
    await adminDb.collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      name,
      email,
      farmSize,
      state,
      district,
      soilType,
      createdAt: FieldValue.serverTimestamp(),
    });

    return { type: 'success', message: 'Account created successfully! Please log in.' };
  } catch (error: any) {
    let message = 'An unexpected error occurred.';
    if (error.code === 'auth/email-already-exists') {
      message = 'This email address is already in use.';
    }
    return { type: 'error', message };
  }
}
