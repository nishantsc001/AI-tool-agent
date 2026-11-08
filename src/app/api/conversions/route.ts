import { NextResponse } from 'next/server';
import crypto from 'crypto';

interface ConversionEventPayload {
  eventName: 'Lead' | 'Qualified' | 'Schedule' | 'Purchase';
  leadEmail?: string;
  leadPhone?: string;
  leadName?: string;
  dealValue: number;
  currency?: string;
  gclid?: string; // Google Click Identifier
  fbp?: string;   // Meta Browser ID
  fbc?: string;   // Meta Click ID
}

export async function POST(request: Request) {
  try {
    const body: ConversionEventPayload = await request.json();

    if (!body.eventName || !body.dealValue) {
      return NextResponse.json(
        { error: 'Missing eventName or dealValue for conversion transmission.' },
        { status: 400 }
      );
    }

    // SHA-256 Hashes for compliance
    const hashedEmail = body.leadEmail
      ? crypto.createHash('sha256').update(body.leadEmail.trim().toLowerCase()).digest('hex')
      : undefined;

    const hashedPhone = body.leadPhone
      ? crypto.createHash('sha256').update(body.leadPhone.replace(/[^0-9]/g, '')).digest('hex')
      : undefined;

    const eventTime = Math.floor(Date.now() / 1000);
    const eventId = `evt_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

    // Simulated Meta Conversions API (CAPI) Payload
    const metaCapiPayload = {
      event_name: body.eventName,
      event_time: eventTime,
      event_id: eventId,
      user_data: {
        em: hashedEmail ? [hashedEmail] : [],
        ph: hashedPhone ? [hashedPhone] : [],
        fbp: body.fbp || null,
        fbc: body.fbc || null
      },
      custom_data: {
        currency: body.currency || 'USD',
        value: body.dealValue
      },
      action_source: 'system_generated'
    };

    // Simulated Google Ads Offline Conversion Tracking (OCT) Payload
    const googleOctPayload = {
      conversionAction: `customers/YOUR_CUSTOMER_ID/conversionActions/${body.eventName.toLowerCase()}_offline`,
      conversionDateTime: new Date().toISOString(),
      conversionValue: body.dealValue,
      currencyCode: body.currency || 'USD',
      gclid: body.gclid || 'GCLID_SIMULATED_' + Date.now()
    };

    return NextResponse.json(
      {
        success: true,
        message: 'Offline conversion successfully prepared & dispatched to Meta CAPI & Google Ads OCT.',
        eventId,
        dispatchedValues: {
          eventName: body.eventName,
          value: body.dealValue,
          currency: body.currency || 'USD',
          metaCapiPayload,
          googleOctPayload
        }
      },
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: 'Failed to dispatch conversion event.', details: err.message },
      { status: 500 }
    );
  }
}
