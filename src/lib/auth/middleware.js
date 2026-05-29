import { verifyToken } from './jwt.js';
import { connectDB }   from '../db/connection.js';
import User            from '../db/models/User.js';
import Subscription    from '../db/models/Subscription.js';

export async function getAuthUser(request) {
  const token = request.cookies.get('jh_token')?.value
    || request.headers.get('authorization')?.replace('Bearer ', '');

  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  await connectDB();

  let user = await User.findOne(
    { _id: payload.userId },
    { hashedPassword: 0 }
  ).lean();

  if (!user) return null;
  
  user = {...user, userId: user._id.toString() };
  return user;
}

export async function getAuthUserWithSubscription(request) {
  const user = await getAuthUser(request);
  if (!user) return null;

  const subscription = await Subscription.findOne(
    { userId: user.userId }
  ).lean();

  const isActive = subscription &&
    ['trialing', 'active'].includes(subscription.status);

  return {
    ...user,
    subscription,
    hasActiveSubscription: isActive,
  };
}

export async function requireAuth(request) {
  const user = await getAuthUser(request);
  if (!user) return { error: 'Unauthorized', status: 401, user: null };
  return { error: null, status: 200, user };
}

export async function requireSubscription(request) {
  const user = await getAuthUserWithSubscription(request);
  if (!user) return { error: 'Unauthorized', status: 401, user: null };
  if (!user.hasActiveSubscription) {
    return { error: 'Subscription required', status: 403, user: null };
  }
  return { error: null, status: 200, user };
}

