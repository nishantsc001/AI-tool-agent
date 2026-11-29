import math
import os
from PIL import Image, ImageDraw, ImageFont

def create_animated_gif():
    width, height = 720, 960  # Optimal 3:4 aspect ratio for both LinkedIn and Pinterest
    frames = []
    total_frames = 24
    
    # Fonts
    try:
        font_logo = ImageFont.truetype("arialbd.ttf", 26)
        font_badge = ImageFont.truetype("arialbd.ttf", 16)
        font_h1 = ImageFont.truetype("arialbd.ttf", 40)
        font_card_title = ImageFont.truetype("arialbd.ttf", 22)
        font_card_sub = ImageFont.truetype("arial.ttf", 17)
        font_metric = ImageFont.truetype("arialbd.ttf", 36)
        font_cta = ImageFont.truetype("arialbd.ttf", 22)
    except Exception:
        font_logo = ImageFont.truetype("arial.ttf", 26)
        font_badge = ImageFont.truetype("arial.ttf", 16)
        font_h1 = ImageFont.truetype("arial.ttf", 40)
        font_card_title = ImageFont.truetype("arial.ttf", 22)
        font_card_sub = ImageFont.truetype("arial.ttf", 17)
        font_metric = ImageFont.truetype("arial.ttf", 36)
        font_cta = ImageFont.truetype("arial.ttf", 22)

    bg_color = (11, 15, 25) # Deep Slate Black

    for i in range(total_frames):
        # Progress 0.0 to 1.0
        t = i / total_frames
        img = Image.new("RGB", (width, height), bg_color)
        draw = ImageDraw.Draw(img)

        # Ambient background glow
        glow_radius = 280
        glow_x = int(width / 2 + math.sin(t * 2 * math.pi) * 80)
        glow_y = 300
        # Subtle radial ambient tint
        for r in range(glow_radius, 0, -40):
            alpha = int(18 * (1 - r / glow_radius))
            draw.ellipse(
                [glow_x - r, glow_y - r, glow_x + r, glow_y + r],
                fill=(15, 23 + alpha, 42 + alpha * 2)
            )

        # 1. Top Bar: Brand & Live Pulse
        draw.text((48, 48), "APEX & CORE", font=font_logo, fill=(255, 255, 255))
        draw.text((230, 52), "// AUTONOMOUS SYSTEMS", font=font_badge, fill=(100, 116, 139))
        
        # Pulsing Live Badge
        pulse_alpha = math.sin(t * 2 * math.pi)
        dot_color = (16, 185, 129) if pulse_alpha > 0 else (5, 150, 105)
        badge_x, badge_y = 520, 46
        draw.rounded_rectangle([badge_x, badge_y, badge_x + 152, badge_y + 32], radius=16, fill=(15, 33, 27), outline=(16, 185, 129))
        draw.ellipse([badge_x + 12, badge_y + 11, badge_x + 22, badge_y + 21], fill=dot_color)
        draw.text((badge_x + 30, badge_y + 7), "SYSTEM LIVE", font=font_badge, fill=(52, 211, 153))

        # Divider line
        draw.line([(48, 96), (width - 48, 96)], fill=(30, 41, 59), width=1)

        # 2. Hero Headline
        draw.text((48, 128), "What runs when your", font=font_h1, fill=(241, 245, 249))
        draw.text((48, 178), "entire team is asleep?", font=font_h1, fill=(56, 189, 248))

        # 3. Step Cards (Pipeline Flow)
        # Card 1: Inbound Trigger
        card1_y = 260
        active1 = i >= 2
        c1_border = (56, 189, 248) if active1 else (30, 41, 59)
        c1_bg = (15, 23, 42) if active1 else (15, 19, 30)
        draw.rounded_rectangle([48, card1_y, width - 48, card1_y + 104], radius=12, fill=c1_bg, outline=c1_border, width=2 if active1 else 1)
        draw.text((72, card1_y + 18), "01 / INBOUND LEAD ARRIVAL", font=font_badge, fill=(56, 189, 248) if active1 else (100, 116, 139))
        draw.text((72, card1_y + 42), "WhatsApp, Web Form or Phone Call", font=font_card_title, fill=(255, 255, 255) if active1 else (148, 163, 184))
        draw.text((72, card1_y + 74), "Logged & categorized instantly in memory", font=font_card_sub, fill=(148, 163, 184))
        
        # Connection line 1 to 2
        line1_prog = min(max((i - 6) / 4, 0.0), 1.0)
        draw.line([(width // 2, card1_y + 104), (width // 2, card1_y + 134)], fill=(56, 189, 248) if line1_prog > 0.5 else (30, 41, 59), width=3)

        # Card 2: AI Triage & Voice
        card2_y = 394
        active2 = i >= 8
        c2_border = (168, 85, 247) if active2 else (30, 41, 59)
        c2_bg = (24, 16, 47) if active2 else (15, 19, 30)
        draw.rounded_rectangle([48, card2_y, width - 48, card2_y + 104], radius=12, fill=c2_bg, outline=c2_border, width=2 if active2 else 1)
        draw.text((72, card2_y + 18), "02 / SUB-500MS CONVERSATIONAL AGENT", font=font_badge, fill=(168, 85, 247) if active2 else (100, 116, 139))
        draw.text((72, card2_y + 42), "Autonomous Symptom / Project Triage", font=font_card_title, fill=(255, 255, 255) if active2 else (148, 163, 184))
        draw.text((72, card2_y + 74), "Speaks with human warmth, answers FAQs 24/7", font=font_card_sub, fill=(148, 163, 184))

        # Connection line 2 to 3
        line2_prog = min(max((i - 12) / 4, 0.0), 1.0)
        draw.line([(width // 2, card2_y + 104), (width // 2, card2_y + 134)], fill=(16, 185, 129) if line2_prog > 0.5 else (30, 41, 59), width=3)

        # Card 3: Calendar Lock & CRM
        card3_y = 528
        active3 = i >= 14
        c3_border = (16, 185, 129) if active3 else (30, 41, 59)
        c3_bg = (11, 33, 27) if active3 else (15, 19, 30)
        draw.rounded_rectangle([48, card3_y, width - 48, card3_y + 104], radius=12, fill=c3_bg, outline=c3_border, width=2 if active3 else 1)
        draw.text((72, card3_y + 18), "03 / ZERO-TOUCH BOOKING & CRM SYNC", font=font_badge, fill=(52, 211, 153) if active3 else (100, 116, 139))
        draw.text((72, card3_y + 42), "Appointment Locked + HubSpot Synced", font=font_card_title, fill=(255, 255, 255) if active3 else (148, 163, 184))
        draw.text((72, card3_y + 74), "Intake SMS dispatched. 0 human clicks required.", font=font_card_sub, fill=(148, 163, 184))

        # 4. Impact Metric Box
        metric_y = 660
        draw.rounded_rectangle([48, metric_y, width - 48, metric_y + 116], radius=16, fill=(17, 24, 39), outline=(55, 65, 81), width=1)
        
        # Animated Speed-to-lead counter
        if i < 8:
            lead_time = "30.0s"
        elif i < 14:
            lead_time = "4.2s"
        else:
            lead_time = "< 500ms"
            
        draw.text((72, metric_y + 20), "SPEED TO LEAD", font=font_badge, fill=(148, 163, 184))
        draw.text((72, metric_y + 48), lead_time, font=font_metric, fill=(52, 211, 153))
        
        draw.line([(360, metric_y + 20), (360, metric_y + 96)], fill=(45, 55, 72), width=1)

        draw.text((384, metric_y + 20), "MANUAL HOURS SAVED", font=font_badge, fill=(148, 163, 184))
        draw.text((384, metric_y + 48), "22+ hrs / wk", font=font_metric, fill=(56, 189, 248))

        # 5. Interactive CTA Bar (Pulsing Glow)
        cta_y = 810
        btn_glow = (56, 189, 248) if (i % 6 < 3) else (14, 165, 233)
        draw.rounded_rectangle([48, cta_y, width - 48, cta_y + 72], radius=14, fill=(14, 165, 233), outline=btn_glow, width=2)
        draw.text((110, cta_y + 22), "RUN FREE WEBSITE & OPS AUDIT  ➔", font=font_cta, fill=(255, 255, 255))

        # Footer link
        draw.text((220, 910), "apex-core-eta.vercel.app", font=font_badge, fill=(100, 116, 139))

        frames.append(img)

    os.makedirs("public", exist_ok=True)
    out_path = "public/apex-automation-showcase.gif"
    frames[0].save(
        out_path,
        save_all=True,
        append_images=frames[1:],
        duration=180, # 180ms per frame
        loop=0,
        optimize=True
    )
    print(f"Animated GIF created successfully at: {out_path} ({os.path.getsize(out_path)} bytes)")

if __name__ == "__main__":
    create_animated_gif()
