// scripts/cloud-dispatcher.ts
// Cloud Dispatcher for GitHub Actions (Zero-PC Cloud Runner)
// Runs twice daily: 09:00 AM IST (03:30 UTC) & 06:00 PM IST (12:30 UTC)

import { TWICE_DAILY_SCHEDULE, SocialPostBundle, getFacebookPayload, getInstagramPayload } from './daily-publisher';
import fs from 'fs';
import path from 'path';

async function dispatchCloudPost() {
  console.log('=== APEX & CORE CLOUD SOCIAL DISPATCHER ===');
  
  // 1. Calculate current IST time (UTC + 5 hours 30 mins)
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const istDate = new Date(utcMs + 5.5 * 3600000);

  const dayOfWeek = istDate.getDay();
  const currentHourIST = istDate.getHours();

  // If passed as CLI argument (e.g. node scripts/cloud-dispatcher.ts morning)
  const argSlot = process.argv[2] as 'morning' | 'evening' | undefined;
  const slot: 'morning' | 'evening' = argSlot || (currentHourIST < 14 ? 'morning' : 'evening');

  console.log(`Current Time (IST): ${istDate.toISOString()}`);
  console.log(`Day of Week: ${dayOfWeek} | Slot: ${slot.toUpperCase()}`);

  const daySchedule = TWICE_DAILY_SCHEDULE[dayOfWeek] || TWICE_DAILY_SCHEDULE[1];
  const bundle: SocialPostBundle = daySchedule[slot];
  const facebookPayload = getFacebookPayload(bundle);
  const instagramPayload = getInstagramPayload(bundle);

  console.log(`\nTheme: ${bundle.theme}`);
  console.log('--- LINKEDIN PAYLOAD ---');
  console.log(`Title: ${bundle.linkedin.title}`);
  console.log(`URL: ${bundle.linkedin.url}`);
  console.log(`Comment Preview: ${bundle.linkedin.comment.substring(0, 120)}...`);

  console.log('\n--- PINTEREST PAYLOAD ---');
  console.log(`Title: ${bundle.pinterest.title}`);
  console.log(`Board ID: ${bundle.pinterest.boardId}`);
  console.log(`Destination: ${bundle.pinterest.sourceUrl}`);
  console.log(`Image: ${bundle.pinterest.imageUrl}`);

  console.log('\n--- FACEBOOK PAGE PAYLOAD ---');
  console.log(`Link URL: ${facebookPayload.linkUrl}`);
  console.log(`Image: ${facebookPayload.imageUrl}`);
  console.log(`Message Preview: ${facebookPayload.message.substring(0, 120)}...`);

  console.log('\n--- INSTAGRAM BUSINESS PAYLOAD ---');
  console.log(`Image: ${instagramPayload.imageUrl}`);
  console.log(`Caption Preview: ${instagramPayload.caption.substring(0, 120)}...`);

  // 2. Dispatch to Make.com or Zapier Webhook if configured in GitHub Secrets / env
  const webhookUrl = process.env.MAKE_WEBHOOK_URL || process.env.ZAPIER_WEBHOOK_URL || process.env.WEBHOOK_URL;

  if (webhookUrl && webhookUrl.startsWith('http')) {
    console.log(`\nDispatching payload to Webhook (${webhookUrl.includes('make.com') ? 'Make.com' : 'Zapier'})...`);
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slot,
          timestamp: istDate.toISOString(),
          theme: bundle.theme,
          linkedin: bundle.linkedin,
          pinterest: bundle.pinterest,
          facebook: facebookPayload,
          instagram: instagramPayload,
        }),
      });

      console.log(`Zapier Response Status: ${response.status}`);
      const responseText = await response.text();
      console.log(`Zapier Response: ${responseText}`);
    } catch (err: any) {
      console.error(`Error sending to Zapier Webhook: ${err?.message}`);
    }
  } else {
    console.log('\n[INFO] ZAPIER_WEBHOOK_URL not set in environment.');
    console.log('Payload generated successfully for GitHub Actions cloud run.');
  }

  // 3. Save audit record
  const logDir = path.join(process.cwd(), 'data', 'cloud-dispatches');
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }

  const logFile = path.join(
    logDir,
    `${istDate.toISOString().split('T')[0]}-${slot}.json`
  );
  fs.writeFileSync(logFile, JSON.stringify({ istTimestamp: istDate.toISOString(), bundle: { ...bundle, facebook: facebookPayload, instagram: instagramPayload } }, null, 2));
  console.log(`✓ Dispatch record saved to: ${logFile}`);
}

dispatchCloudPost().catch((err) => {
  console.error('Fatal dispatch error:', err);
  process.exit(1);
});
