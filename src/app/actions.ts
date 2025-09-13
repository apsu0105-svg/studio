
'use server';

import { redirect } from 'next/navigation';

export async function navigateToRoom(formData: FormData) {
  const roomName = formData.get('roomName') as string;
  if (roomName) {
    const slug = roomName.trim().toLowerCase().replace(/\s+/g, '-');
    redirect(`/rooms/${slug}`);
  }
}
