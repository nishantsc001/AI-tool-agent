// scripts/export-google-sheets.ts
import { DAILY_POSTS_LIBRARY } from './daily-publisher';
import fs from 'fs';

interface ExportRow {
  slot: string;
  theme: string;
  linkedinComment: string;
  linkedinTitle: string;
  linkedinDescription: string;
  websiteUrl: string;
  imageUrl: string;
  facebookMessage: string;
  facebookLinkUrl: string;
  facebookImageUrl: string;
  instagramCaption: string;
  instagramImageUrl: string;
}

const allPosts: ExportRow[] = DAILY_POSTS_LIBRARY.map((b) => ({
  slot: b.slot,
  theme: b.theme,
  linkedinComment: b.linkedin.comment,
  linkedinTitle: b.linkedin.title,
  linkedinDescription: b.linkedin.description,
  websiteUrl: b.linkedin.url,
  imageUrl: b.linkedin.imageUrl,
  facebookMessage: b.facebook.message,
  facebookLinkUrl: b.facebook.linkUrl,
  facebookImageUrl: b.facebook.imageUrl,
  instagramCaption: b.instagram.caption,
  instagramImageUrl: b.instagram.imageUrl,
}));

fs.writeFileSync('scripts/google_apps_script.js', `// Google Apps Script for Autonomous Social Posting (30-Day Rotation)
// LinkedIn, Facebook Page & Instagram for Business (Pinterest removed for Zapier free tier)

const POSTS_LIBRARY = ${JSON.stringify(allPosts, null, 2)};

function publishNextSocialPost() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let liveSheet = ss.getSheetByName('Live_Queue');
  if (!liveSheet) {
    liveSheet = ss.insertSheet('Live_Queue');
    liveSheet.appendRow([
      'Slot', 'Theme', 'LinkedIn_Comment', 'LinkedIn_Title', 'Website_URL', 'Image_URL',
      'Facebook_Message', 'Facebook_Link_URL', 'Facebook_Image_URL',
      'Instagram_Caption', 'Instagram_Image_URL'
    ]);
  }

  const props = PropertiesService.getScriptProperties();
  let currentIndex = parseInt(props.getProperty('POST_INDEX') || '0', 10);
  if (currentIndex >= POSTS_LIBRARY.length) {
    currentIndex = 0;
  }

  const post = POSTS_LIBRARY[currentIndex];

  liveSheet.appendRow([
    post.slot,
    post.theme,
    post.linkedinComment,
    post.linkedinTitle,
    post.websiteUrl,
    post.imageUrl,
    post.facebookMessage,
    post.facebookLinkUrl,
    post.facebookImageUrl,
    post.instagramCaption,
    post.instagramImageUrl
  ]);

  props.setProperty('POST_INDEX', (currentIndex + 1).toString());
  Logger.log('Successfully queued post index: ' + currentIndex + ' (' + post.theme + ')');
}
`);

console.log('Generated scripts/google_apps_script.js successfully with', allPosts.length, 'posts.');
