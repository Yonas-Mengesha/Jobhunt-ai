import { NextResponse }               from 'next/server';
import { getAuthUserWithSubscription } from '@/lib/auth/middleware';

export async function GET(request) {
  const user = await getAuthUserWithSubscription(request);

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({
    user: {
      userId: user.userId,
      name:   user.name,
      email:  user.email,
    },
    subscription:          user.subscription,
    hasActiveSubscription: user.hasActiveSubscription,
  });
}