// scripts/export-google-sheets.ts
import { TWICE_DAILY_SCHEDULE, getFacebookPayload, getInstagramPayload } from './daily-publisher';
import fs from 'fs';

interface ExportRow {
  slot: string;
  theme: string;
  linkedinComment: string;
  linkedinTitle: string;
  websiteUrl: string;
  pinterestTitle: string;
  pinterestDescription: string;
  pinterestImageUrl: string;
  pinterestBoardId: string;
  facebookMessage: string;
  facebookLinkUrl: string;
  facebookImageUrl: string;
  instagramCaption: string;
  instagramImageUrl: string;
}

const allPosts: ExportRow[] = [];

for (let day = 0; day <= 6; day++) {
  const daySchedule = TWICE_DAILY_SCHEDULE[day];
  if (!daySchedule) continue;
  (['morning', 'evening'] as const).forEach((slot) => {
    const b = daySchedule[slot];
    const fb = getFacebookPayload(b);
    const ig = getInstagramPayload(b);
    allPosts.push({
      slot: b.slot,
      theme: b.theme,
      linkedinComment: b.linkedin.comment,
      linkedinTitle: b.linkedin.title,
      websiteUrl: b.linkedin.url,
      pinterestTitle: b.pinterest.title,
      pinterestDescription: b.pinterest.description,
      pinterestImageUrl: b.pinterest.imageUrl,
      pinterestBoardId: b.pinterest.boardId,
      facebookMessage: fb.message,
      facebookLinkUrl: fb.linkUrl,
      facebookImageUrl: fb.imageUrl,
      instagramCaption: ig.caption,
      instagramImageUrl: ig.imageUrl,
    });
  });
}

// Write JSON for easy embedding into Google Apps Script
fs.writeFileSync('scripts/google_apps_script.js', `// Google Apps Script for Autonomous Social Posting
// Automatically adds the next post to 'Live_Queue' twice a day (9:00 AM & 6:00 PM IST)

const POSTS_LIBRARY = ${JSON.stringify(allPosts, null, 2)};

function publishNextSocialPost() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let liveSheet = ss.getSheetByName('Live_Queue');
  if (!liveSheet) {
    liveSheet = ss.insertSheet('Live_Queue');
    liveSheet.appendRow([
      'Slot', 'Theme', 'LinkedIn_Comment', 'LinkedIn_Title', 'Website_URL',
      'Pinterest_Title', 'Pinterest_Description', 'Pinterest_Image_URL', 'Pinterest_Board_ID',
      'Facebook_Message', 'Facebook_Link_URL', 'Facebook_Image_URL',
      'Instagram_Caption', 'Instagram_Image_URL'
    ]);
  }

  // Get current pointer index from Script Properties
  const props = PropertiesService.getScriptProperties();
  let currentIndex = parseInt(props.getProperty('POST_INDEX') || '0', 10);
  if (currentIndex >= POSTS_LIBRARY.length) {
    currentIndex = 0; // Rotate continuously
  }

  const post = POSTS_LIBRARY[currentIndex];

  // Append new row -> Triggers Zapier free tier immediately!
  liveSheet.appendRow([
    post.slot,
    post.theme,
    post.linkedinComment,
    post.linkedinTitle,
    post.websiteUrl,
    post.pinterestTitle,
    post.pinterestDescription,
    post.pinterestImageUrl,
    post.pinterestBoardId,
    post.facebookMessage,
    post.facebookLinkUrl,
    post.facebookImageUrl,
    post.instagramCaption,
    post.instagramImageUrl
  ]);

  // Advance pointer to the next post
  props.setProperty('POST_INDEX', (currentIndex + 1).toString());
  Logger.log('Successfully published post index: ' + currentIndex + ' (' + post.theme + ')');
}
`);

console.log('Generated scripts/google_apps_script.js successfully with', allPosts.length, 'posts.');
