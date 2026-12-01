// scripts/cloud-dispatcher.ts
// Cloud Dispatcher for GitHub Actions (Zero-PC Cloud Runner)
// Rotates across 30 fresh Apex & Core posts (LinkedIn, Facebook Page & Instagram)

import { DAILY_POSTS_LIBRARY, SocialPostBundle, getFacebookPayload, getInstagramPayload } from './daily-publisher';
import fs from 'fs';
import path from 'path';

async function dispatchCloudPost() {
  console.log('=== APEX & CORE CLOUD SOCIAL DISPATCHER ===');

  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const istDate = new Date(utcMs + 5.5 * 3600000);
  const currentHourIST = istDate.getHours();

  const argSlot = process.argv[2] as 'morning' | 'evening' | undefined;
  const slot: 'morning' | 'evening' = argSlot || (currentHourIST < 14 ? 'morning' : 'evening');

  const epochDays = Math.floor(now.getTime() / 86400000);
  const postIndex = (epochDays * 2 + (slot === 'evening' ? 1 : 0)) % DAILY_POSTS_LIBRARY.length;
  const bundle: SocialPostBundle = DAILY_POSTS_LIBRARY[postIndex];
  const facebookPayload = getFacebookPayload(bundle);
  const instagramPayload = getInstagramPayload(bundle);

  console.log(`Current Time (IST): ${istDate.toISOString()}`);
  console.log(`Post Index: ${postIndex + 1}/${DAILY_POSTS_LIBRARY.length} | Slot: ${slot.toUpperCase()}`);
  console.log(`Theme: ${bundle.theme}`);

  console.log('\n--- LINKEDIN PAYLOAD ---');
  console.log(`Title: ${bundle.linkedin.title}`);
  console.log(`URL: ${bundle.linkedin.url}`);
  console.log(`Comment Preview: ${bundle.linkedin.comment.substring(0, 120)}...`);

  console.log('\n--- FACEBOOK PAGE PAYLOAD ---');
  console.log(`Link URL: ${facebookPayload.linkUrl}`);
  console.log(`Image: ${facebookPayload.imageUrl}`);
  console.log(`Message Preview: ${facebookPayload.message.substring(0, 120)}...`);

  console.log('\n--- INSTAGRAM BUSINESS PAYLOAD ---');
  console.log(`Image: ${instagramPayload.imageUrl}`);
  console.log(`Caption Preview: ${instagramPayload.caption.substring(0, 120)}...`);

  const webhookUrl = process.env.MAKE_WEBHOOK_URL || process.env.ZAPIER_WEBHOOK_URL || process.env.WEBHOOK_URL;

  if (webhookUrl && webhookUrl.startsWith('http')) {
    console.log(`\nDispatching payload to Webhook (${webhookUrl.includes('make.com') ? 'Make.com' : 'Zapier'})...`);
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slot,
          postIndex,
          timestamp: istDate.toISOString(),
          theme: bundle.theme,
          linkedin: bundle.linkedin,
          facebook: facebookPayload,
          instagram: instagramPayload,
        }),
      });

      console.log(`Webhook Response Status: ${response.status}`);
      const responseText = await response.text();
      console.log(`Webhook Response: ${responseText}`);
    } catch (err: any) {
      console.error(`Error sending to Webhook: ${err?.message}`);
    }
  } else {
    console.log('\n[INFO] Webhook URL not set; primary cloud scheduling runs natively via Zapier Schedule workflow.');
  }

  const logDir = path.join(process.cwd(), 'data', 'cloud-dispatches');
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }

  const logFile = path.join(
    logDir,
    `${istDate.toISOString().split('T')[0]}-${slot}.json`
  );
  fs.writeFileSync(logFile, JSON.stringify({ istTimestamp: istDate.toISOString(), postIndex, bundle }, null, 2));
  console.log(`✓ Dispatch record saved to: ${logFile}`);
}

dispatchCloudPost().catch((err) => {
  console.error('Fatal dispatch error:', err);
  process.exit(1);
});
