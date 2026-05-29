import { NextResponse } from 'next/server';
import bcrypt           from 'bcryptjs';
import { connectDB }    from '@/lib/db/connection';
import User             from '@/lib/db/models/User';
import Subscription     from '@/lib/db/models/Subscription';
import { generateToken }    from '@/lib/auth/jwt';

export async function POST(request) {
  try {
    await connectDB();
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email and password are required' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters' },
        { status: 400 }
      );
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists' },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user         = await User.create({ name, email, hashedPassword });

    // Create a 7-day trial subscription automatically
    const trialEndsAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const subscription = await Subscription.create({
      userId:      user._id.toString(),
      status:      'trialing',
      trialEndsAt,
    });

    const payload = { 
        userId: user._id.toString(), 
        email: user.email 
    };

    const token = generateToken(payload);

    const response = NextResponse.json({
      success: true,
      user: {
        userId: user._id.toString(),
        name:   user.name,
        email:  user.email,
      },
      subscription: subscription,
    });

    response.cookies.set('jh_token', token, {
      httpOnly: true,
      secure:   process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge:   7 * 24 * 60 * 60, // 7 days
      path:     '/',
    });

    return response;

  } catch (err) {
    console.error('[REGISTER]', err.message);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}