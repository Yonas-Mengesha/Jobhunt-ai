import { NextResponse } from 'next/server';
import bcrypt           from 'bcryptjs';
import { connectDB }    from '@/lib/db/connection';
import User             from '@/lib/db/models/User';
import Subscription     from '@/lib/db/models/Subscription';
import { generateToken }    from '@/lib/auth/jwt';

export async function POST(request) {
  try {
    await connectDB();
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email: email.toLowerCase() }).lean();
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const passwordMatch = await bcrypt.compare(password, user.hashedPassword);
    if (!passwordMatch) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const subscription = await Subscription.findOne(
      { userId: user._id.toString() }
    ).lean();
    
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
      subscription,
    });

    response.cookies.set('jh_token', token, {
      httpOnly: true,
      secure:   process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge:   7 * 24 * 60 * 60,
      path:     '/',
    });

    return response;

  } catch (err) {
    console.error('[LOGIN]', err.message);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}