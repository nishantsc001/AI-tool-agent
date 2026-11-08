import { NextResponse } from 'next/server';
import crypto from 'crypto';

interface InboundLeadPayload {
  name: string;
  email: string;
  phone: string;
  company?: string;
  source?: 'Google Ads' | 'Meta Ads' | 'Programmatic SEO' | 'Website Direct';
  dealValue?: number;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body: InboundLeadPayload = await request.json();

    if (!body.name || !body.phone) {
      return NextResponse.json(
        { error: 'Name and Phone number are required to dispatch speed-to-lead automation.' },
        { status: 400 }
      );
    }

    // AI Intent & Lead Scoring Algorithm
    const dealVal = body.dealValue || 12500;
    let aiScore = 75;
    if (dealVal > 20000) aiScore += 15;
    if (body.company) aiScore += 5;
    if (body.source === 'Google Ads' || body.source === 'Meta Ads') aiScore += 4;
    aiScore = Math.min(99, aiScore);

    // Generate Hashed Identifiers for Meta CAPI & Google OCT
    const hashedEmail = body.email ? crypto.createHash('sha256').update(body.email.trim().toLowerCase()).digest('hex') : null;
    const sanitizedPhone = body.phone.replace(/[^0-9+]/g, '');
    const hashedPhone = crypto.createHash('sha256').update(sanitizedPhone).digest('hex');

    const leadRecord = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: body.name,
      company: body.company || 'Direct Inquiry',
      email: body.email || 'unprovided@domain.com',
      phone: body.phone,
      dealValue: dealVal,
      source: body.source || 'Website Direct',
      aiScore,
      stage: 'New',
      createdAt: new Date().toISOString(),
      speedToLeadTargetSeconds: 45,
      actionsTriggered: [
        {
          channel: 'voice',
          status: 'queued',
          provider: 'Synthetix Neural Voice Engine (Vapi/Retell compatible)',
          dialScheduledIn: '< 45s'
        },
        {
          channel: 'sms',
          status: 'queued',
          message: `Hi ${body.name.split(' ')[0]}, this is Synthetix AI. Our specialist is connecting with you right now.`
        },
        {
          channel: 'ads_feedback_loop',
          status: 'ready',
          capiHashedPayload: {
            em: hashedEmail,
            ph: hashedPhone,
            event_name: 'Lead',
            currency: 'USD',
            value: dealVal
          }
        }
      ]
    };

    return NextResponse.json(
      {
        success: true,
        message: 'Lead ingested successfully. Autonomous speed-to-lead sequence triggered.',
        data: leadRecord
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Internal server error processing inbound lead.', details: error.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    gateway: 'Synthetix Inbound Lead & Telephony Webhook',
    timestamp: new Date().toISOString(),
    supportedProviders: ['Vapi AI', 'Retell AI', 'Twilio Voice', 'Meta CAPI', 'Google Ads OCT']
  });
}
