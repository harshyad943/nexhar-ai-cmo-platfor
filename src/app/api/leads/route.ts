import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { nexharLeads } from '@/db/schema';
import { eq, like, or, and, desc } from 'drizzle-orm';

const VALID_ROLE_TYPES = ["Individual Creator", "Entrepreneur", "Company", "Agency"];
const VALID_SOCIAL_PRESENCE = ["Starting Out", "Growing", "Well-Established"];
const VALID_AUDIENCE_SIZE = ["0-1K", "1K-10K", "10K-50K", "50K+"];
const VALID_SOCIAL_PLATFORMS = ["Instagram", "LinkedIn", "YouTube", "X", "Other"];
const VALID_GROWTH_GOALS = ["Increase Engagement", "Brand Awareness", "Sales", "Personal Branding", "Thought Leadership", "Community Building"];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate fullName
    if (!body.fullName || typeof body.fullName !== 'string' || body.fullName.trim() === '') {
      return NextResponse.json(
        { error: "Full name is required", code: "MISSING_FULL_NAME" },
        { status: 400 }
      );
    }

    // Validate email
    if (!body.email || typeof body.email !== 'string' || body.email.trim() === '') {
      return NextResponse.json(
        { error: "Email is required", code: "MISSING_EMAIL" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email.trim())) {
      return NextResponse.json(
        { error: "Invalid email format", code: "INVALID_EMAIL_FORMAT" },
        { status: 400 }
      );
    }

    // Validate roleType
    if (!body.roleType || typeof body.roleType !== 'string') {
      return NextResponse.json(
        { error: "Role type is required", code: "MISSING_ROLE_TYPE" },
        { status: 400 }
      );
    }

    if (!VALID_ROLE_TYPES.includes(body.roleType)) {
      return NextResponse.json(
        { error: `Invalid role type. Must be one of: ${VALID_ROLE_TYPES.join(', ')}`, code: "INVALID_ROLE_TYPE" },
        { status: 400 }
      );
    }

    // Validate socialPlatforms
    if (!body.socialPlatforms) {
      return NextResponse.json(
        { error: "Social platforms are required", code: "MISSING_SOCIAL_PLATFORMS" },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.socialPlatforms)) {
      return NextResponse.json(
        { error: "Social platforms must be an array", code: "INVALID_SOCIAL_PLATFORMS_FORMAT" },
        { status: 400 }
      );
    }

    if (body.socialPlatforms.length === 0) {
      return NextResponse.json(
        { error: "At least one social platform must be selected", code: "EMPTY_SOCIAL_PLATFORMS" },
        { status: 400 }
      );
    }

    // Validate socialPresence
    if (!body.socialPresence || typeof body.socialPresence !== 'string') {
      return NextResponse.json(
        { error: "Social presence is required", code: "MISSING_SOCIAL_PRESENCE" },
        { status: 400 }
      );
    }

    if (!VALID_SOCIAL_PRESENCE.includes(body.socialPresence)) {
      return NextResponse.json(
        { error: `Invalid social presence. Must be one of: ${VALID_SOCIAL_PRESENCE.join(', ')}`, code: "INVALID_SOCIAL_PRESENCE" },
        { status: 400 }
      );
    }

    // Validate audienceSize
    if (!body.audienceSize || typeof body.audienceSize !== 'string') {
      return NextResponse.json(
        { error: "Audience size is required", code: "MISSING_AUDIENCE_SIZE" },
        { status: 400 }
      );
    }

    if (!VALID_AUDIENCE_SIZE.includes(body.audienceSize)) {
      return NextResponse.json(
        { error: `Invalid audience size. Must be one of: ${VALID_AUDIENCE_SIZE.join(', ')}`, code: "INVALID_AUDIENCE_SIZE" },
        { status: 400 }
      );
    }

    // Validate contentStyle
    if (!body.contentStyle || typeof body.contentStyle !== 'string' || body.contentStyle.trim() === '') {
      return NextResponse.json(
        { error: "Content style is required", code: "MISSING_CONTENT_STYLE" },
        { status: 400 }
      );
    }

    // Validate growthGoals
    if (!body.growthGoals) {
      return NextResponse.json(
        { error: "Growth goals are required", code: "MISSING_GROWTH_GOALS" },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.growthGoals)) {
      return NextResponse.json(
        { error: "Growth goals must be an array", code: "INVALID_GROWTH_GOALS_FORMAT" },
        { status: 400 }
      );
    }

    if (body.growthGoals.length === 0) {
      return NextResponse.json(
        { error: "At least one growth goal must be selected", code: "EMPTY_GROWTH_GOALS" },
        { status: 400 }
      );
    }

    // Validate engagementPriorities
    if (!body.engagementPriorities || typeof body.engagementPriorities !== 'string' || body.engagementPriorities.trim() === '') {
      return NextResponse.json(
        { error: "Engagement priorities are required", code: "MISSING_ENGAGEMENT_PRIORITIES" },
        { status: 400 }
      );
    }

    // Sanitize and prepare data
    const sanitizedData = {
      fullName: body.fullName.trim(),
      email: body.email.trim().toLowerCase(),
      roleType: body.roleType,
      companyName: body.companyName ? body.companyName.trim() : null,
      socialPlatforms: JSON.stringify(body.socialPlatforms),
      socialPresence: body.socialPresence,
      audienceSize: body.audienceSize,
      contentStyle: body.contentStyle.trim(),
      growthGoals: JSON.stringify(body.growthGoals),
      engagementPriorities: body.engagementPriorities.trim(),
      websiteUrl: body.websiteUrl ? body.websiteUrl.trim() : null,
      additionalRequirements: body.additionalRequirements ? body.additionalRequirements.trim() : null,
      createdAt: new Date().toISOString(),
    };

    // Insert into database
    const newLead = await db.insert(nexharLeads)
      .values(sanitizedData)
      .returning();

    // Parse JSON fields back to arrays for response
    const responseData = {
      ...newLead[0],
      socialPlatforms: JSON.parse(newLead[0].socialPlatforms as string),
      growthGoals: JSON.parse(newLead[0].growthGoals as string),
    };

    return NextResponse.json(responseData, { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    // Pagination parameters
    const limit = Math.min(parseInt(searchParams.get('limit') ?? '10'), 100);
    const offset = parseInt(searchParams.get('offset') ?? '0');
    
    // Search parameter
    const search = searchParams.get('search');
    
    // Filter parameter
    const roleType = searchParams.get('roleType');

    // Build query
    let query = db.select().from(nexharLeads);

    // Build where conditions
    const conditions = [];

    // Add search condition
    if (search) {
      const searchCondition = or(
        like(nexharLeads.fullName, `%${search}%`),
        like(nexharLeads.email, `%${search}%`),
        like(nexharLeads.companyName, `%${search}%`)
      );
      conditions.push(searchCondition);
    }

    // Add roleType filter
    if (roleType && VALID_ROLE_TYPES.includes(roleType)) {
      conditions.push(eq(nexharLeads.roleType, roleType));
    }

    // Apply where conditions
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    // Apply ordering and pagination
    const results = await query
      .orderBy(desc(nexharLeads.createdAt))
      .limit(limit)
      .offset(offset);

    // Parse JSON fields back to arrays
    const parsedResults = results.map(lead => ({
      ...lead,
      socialPlatforms: JSON.parse(lead.socialPlatforms as string),
      growthGoals: JSON.parse(lead.growthGoals as string),
    }));

    return NextResponse.json(parsedResults, { status: 200 });

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}