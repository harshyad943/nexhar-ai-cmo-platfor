import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { onboardingResponses } from '@/db/schema';
import { eq, like, or, and, desc } from 'drizzle-orm';

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Extract fields from request body
    const {
      userType,
      goals,
      goalsDescription,
      platforms,
      contentStyle,
      customStyle,
      teamSize,
      fullName,
      email,
      companyName,
      bookingDate,
      bookingTime
    } = body;

    // Validate required fields
    if (!userType) {
      return NextResponse.json({
        error: "User type is required",
        code: "MISSING_USER_TYPE"
      }, { status: 400 });
    }

    if (!goals) {
      return NextResponse.json({
        error: "Goals are required",
        code: "MISSING_GOALS"
      }, { status: 400 });
    }

    // Validate goals is an array
    if (!Array.isArray(goals)) {
      return NextResponse.json({
        error: "Goals must be an array",
        code: "INVALID_GOALS_FORMAT"
      }, { status: 400 });
    }

    if (goals.length === 0) {
      return NextResponse.json({
        error: "At least one goal is required",
        code: "EMPTY_GOALS_ARRAY"
      }, { status: 400 });
    }

    if (!goalsDescription) {
      return NextResponse.json({
        error: "Goals description is required",
        code: "MISSING_GOALS_DESCRIPTION"
      }, { status: 400 });
    }

    if (!platforms) {
      return NextResponse.json({
        error: "Platforms are required",
        code: "MISSING_PLATFORMS"
      }, { status: 400 });
    }

    // Validate platforms is an array
    if (!Array.isArray(platforms)) {
      return NextResponse.json({
        error: "Platforms must be an array",
        code: "INVALID_PLATFORMS_FORMAT"
      }, { status: 400 });
    }

    if (platforms.length === 0) {
      return NextResponse.json({
        error: "At least one platform is required",
        code: "EMPTY_PLATFORMS_ARRAY"
      }, { status: 400 });
    }

    if (!contentStyle) {
      return NextResponse.json({
        error: "Content style is required",
        code: "MISSING_CONTENT_STYLE"
      }, { status: 400 });
    }

    if (!fullName || fullName.trim() === '') {
      return NextResponse.json({
        error: "Full name is required",
        code: "MISSING_FULL_NAME"
      }, { status: 400 });
    }

    if (!email || email.trim() === '') {
      return NextResponse.json({
        error: "Email is required",
        code: "MISSING_EMAIL"
      }, { status: 400 });
    }

    // Validate email format
    if (!EMAIL_REGEX.test(email.trim())) {
      return NextResponse.json({
        error: "Invalid email format",
        code: "INVALID_EMAIL_FORMAT"
      }, { status: 400 });
    }

    if (!bookingDate) {
      return NextResponse.json({
        error: "Booking date is required",
        code: "MISSING_BOOKING_DATE"
      }, { status: 400 });
    }

    if (!bookingTime) {
      return NextResponse.json({
        error: "Booking time is required",
        code: "MISSING_BOOKING_TIME"
      }, { status: 400 });
    }

    // Prepare data for insertion
    const insertData = {
      userType: userType.trim(),
      goals: JSON.stringify(goals),
      goalsDescription: goalsDescription.trim(),
      platforms: JSON.stringify(platforms),
      contentStyle: contentStyle.trim(),
      customStyle: customStyle ? customStyle.trim() : null,
      teamSize: teamSize ? teamSize.trim() : null,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      companyName: companyName ? companyName.trim() : null,
      bookingDate: bookingDate.trim(),
      bookingTime: bookingTime.trim(),
      createdAt: new Date().toISOString()
    };

    // Insert into database
    const newResponse = await db.insert(onboardingResponses)
      .values(insertData)
      .returning();

    // Parse JSON fields back for response
    const responseData = {
      ...newResponse[0],
      goals: JSON.parse(newResponse[0].goals as string),
      platforms: JSON.parse(newResponse[0].platforms as string)
    };

    return NextResponse.json(responseData, { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({
      error: 'Internal server error: ' + (error as Error).message
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Pagination parameters
    const limit = Math.min(parseInt(searchParams.get('limit') ?? '10'), 100);
    const offset = parseInt(searchParams.get('offset') ?? '0');

    // Search parameter
    const search = searchParams.get('search');

    // Filter parameters
    const userTypeFilter = searchParams.get('userType');

    // Build query
    let query = db.select().from(onboardingResponses);

    // Apply filters
    const conditions = [];

    if (search) {
      const searchTerm = `%${search}%`;
      conditions.push(
        or(
          like(onboardingResponses.fullName, searchTerm),
          like(onboardingResponses.email, searchTerm),
          like(onboardingResponses.companyName, searchTerm)
        )
      );
    }

    if (userTypeFilter) {
      conditions.push(eq(onboardingResponses.userType, userTypeFilter));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    // Apply ordering (most recent first)
    query = query.orderBy(desc(onboardingResponses.createdAt));

    // Apply pagination
    const results = await query.limit(limit).offset(offset);

    // Parse JSON fields for all results
    const parsedResults = results.map(result => ({
      ...result,
      goals: JSON.parse(result.goals as string),
      platforms: JSON.parse(result.platforms as string)
    }));

    return NextResponse.json(parsedResults, { status: 200 });

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({
      error: 'Internal server error: ' + (error as Error).message
    }, { status: 500 });
  }
}