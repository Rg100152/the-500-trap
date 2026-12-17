# THE ₹500 TRAP — Content Specification

Use the exact text below for each HTML section. Do NOT paraphrase.
Do NOT add facts. Do NOT remove status labels [Reported]/[Observed]/[Unverified].

## HEADER BANNER

Navy blue banner, white Impact text:

THE ₹500 TRAP
Independent Digital Safety Investigation

Marquee below banner (scrolling right to left):

⚠ EDUCATIONAL INVESTIGATION ONLY — NO SCREENSHOTS — ALL CLAIMS LABELLED — VERIFY BEFORE YOU TRUST ⚠

## UNDER CONSTRUCTION BOX

🚧 UNDER CONSTRUCTION 🚧
This investigation is ongoing. New findings are added as they are verified.

## SIDEBAR NAVIGATION

📁 MAIN MENU
─────────────
▶ Home
▶ Executive Summary
▶ The Story
▶ Timeline
▶ How the Fraud Worked
▶ Technical Details
▶ Red Flags
▶ Safety Checklist
▶ Findings
▶ About Researcher
─────────────
🔗 GitHub

## HERO SECTION

H1: THE ₹500 TRAP

H2: How a suspicious reward app promised ₹500 in 24 hours and then asked for WhatsApp access and call forwarding

Button 1: 📖 Read the Full Story ↓
Button 2: 📋 Copy Report Summary

Note: No screenshots are published. Every claim is labelled Reported, Observed, or Unverified.

## EXECUTIVE SUMMARY

4 cards in a horizontal table row:

Card 1:
💰 CLAIMED REWARD
₹500
Reported

Card 2:
⏰ CLAIMED TIME
24 Hours
Never verified

Card 3:
📱 PLATFORM
Android APK
Sideloaded

Card 4:
⚠️ MAIN CONCERN
Account + Phone Access
WhatsApp linking + forwarding

## THE STORY

### [1] THE DOWNLOAD [Reported]
It started with a message promising ₹500 in 24 hours. The APK arrived outside the Play Store — shared as a file, not a link to a verified listing. There was no developer page, no review history, no privacy policy. On Android, installing an app from outside the Play Store means the user is personally vouching for the file. That is the first moment the trust boundary breaks.

### [2] THE ACCOUNT SCREEN [Observed]
The app opened a bare registration interface. The tester entered a trivial username and password — Admin / Admin@101011 — expecting the app to reject it. It did not. A dashboard appeared immediately. This is where a careful investigator stops and asks: does the app accept any credentials? Is there a hidden default account? Is the registration logic broken? None of these can be confirmed from one session. What we can say is that a production reward app should never let a user in with a guessable admin-style login.

### [3] THE REWARD SCREEN [Reported]
The dashboard displayed the promise again: ₹500 would be credited within 24 hours after completing the required steps. No terms. No payment method. No transaction ID format. No way to check status later. A legitimate payout system always shows a trail — this one showed only a countdown feeling.

### [4] THE WHATSAPP LINKING REQUEST [Reported]
The app then opened WhatsApp's Linked Devices flow. In plain terms, linking a device means granting that device access to the account — its chats, its contacts, and the ability to send messages as the user. A reward app has no legitimate reason to ask for this. This was the moment the case shifted from "suspicious app" to "potential account takeover vector."

### [5] THE FORWARDING REQUEST [Reported]
Next came an automated prompt involving call and message forwarding to another mobile number. Call forwarding silently redirects incoming calls. SMS forwarding silently redirects incoming texts — including one-time passwords from banks, UPI apps, and other services. Forwarding to a number the user does not control is, by itself, a red flag serious enough to stop the entire process. No instructions for enabling forwarding are reproduced in this report, by design.

### [6] THE ₹500 THAT NEVER CAME [Unverified]
After the requested actions were completed, the app repeated the same claim: ₹500 would be credited within 24 hours. No payment was observed during the testing window. The app operator's identity remains unknown, and no evidence of a legitimate payment mechanism was found.

### THE PATTERN
Read as a chain, the sequence is not random. Each step lowers the user's guard and raises the attacker's access:

Install → Trust → Dashboard → Link Device → Forward Calls/SMS → Wait for Money That Never Arrives

The ₹500 is not the product. The ₹500 is the price tag placed on the user's account access.

## INCIDENT TIMELINE

Instruction text: Click any row to highlight it.

STEP | EVENT | RISK | STATUS
1 | APK Download | Unknown source, no Play Store verification | Reported
2 | Account Creation | Guessable admin credentials | Observed
3 | Dashboard Access | Auth bypass unverified | Observed
4 | WhatsApp Linking Prompt | Unknown device access | Reported
5 | Forwarding Prompt | OTP + call interception | Reported
6 | ₹500 Reward Claim | No payment ever verified | Unverified

## HOW THE FRAUD WORKED

### [1] THE BAIT
A realistic, time-limited reward. ₹500. 24 hours. "Just complete a few steps." A short deadline stops the user from thinking critically.

### [2] THE DELIVERY
Sideloaded APK outside the Play Store. No developer footprint. No reviews to warn victims. No privacy policy to read.

### [3] THE TRUST BRIDGE
A trivial login works. The app looks "functional." The user feels it is real. The dashboard confirms the reward is "processing."

### [4] THE DEVICE LINK
WhatsApp Linked Devices. Now the attacker can read every chat, every contact, and send messages as the user — all without touching the user's phone again.

### [5] THE SILENT REDIRECT
Call and SMS forwarding to the attacker's number. OTPs from banks and UPI apps flow to the attacker. Private calls go to the attacker. The user's phone looks normal.

### [6] THE VANISHING PAYOUT
24 hours pass. No money. The app ignores the user. The attacker already has what they wanted: chat access, OTP interception, and the user's trust for the next lure.

## TECHNICAL DETAILS

### Card 1 — Authentication Observation
Admin / Admin@101011 reached a dashboard. That is an observation, not a verdict. Four explanations remain possible:
- Demo credentials built into the app for show
- A hardcoded test account left in the build
- Weak or missing password validation
- Registration logic that fails open

Why this matters: A reward app that lets a user in with a guessable admin-style login is either careless or deceptive. But calling it a "vulnerability" without testing the login logic would be overreach — and this report does not overreach.

### Card 2 — WhatsApp Linked Devices
Linking a device gives it access to chats, contacts, and the ability to act as the user. The app opened this flow during a reward process — a step with no legitimate connection to earning money.
- Linked devices can read messages and contacts
- An unknown device can intercept or impersonate
- Users rarely check this list
- Removal is simple once you know where to look

How to check: WhatsApp → Settings → Linked Devices. Review every entry. If you do not recognise a device, log it out. Then enable two-step verification. This is a read-only check — nothing here can harm your account.

### Card 3 — Call & SMS Forwarding
Forwarding silently redirects incoming calls or texts to another number. The app prompted an automated flow to set this up. A reward app that needs your OTP stream is not paying you — it is reading your verification codes.
- Forwarded SMS can include bank and UPI OTPs
- Forwarded calls can expose private conversations
- Forwarding is often invisible after setup
- Your mobile operator can help reverse it

The safety rule: Never forward calls or SMS to a number you do not own. This report deliberately omits any forwarding commands or setup steps. If you suspect forwarding is active, contact your mobile operator directly to review and disable it.

## RED FLAGS

⚠️ Unrealistic Reward Promises
₹500 in 24 hours for simple taps is a classic lure. Real payouts have terms, delays, and a trail.

⚠️ Unnecessary Account Linking
A reward app has no reason to touch WhatsApp Linked Devices. The request itself is the evidence.

⚠️ Unknown Forwarding Requests
Any prompt to forward calls or SMS to another number is a serious security concern — full stop.

⚠️ Unclear Developer Identity
No developer name, no company, no privacy policy. An app that hides who made it has a reason to hide.

⚠️ Excessive Permissions
If the app asks for SMS, call, and accessibility access for a "reward," the permissions are the product.

⚠️ No Transparent Payment Verification
No transaction ID, no status page, no support channel. The reward is a feeling, not a payment.

## SAFETY CHECKLIST

Work through this list. Progress: [0 of 8 done]

☐ Check WhatsApp Linked Devices
☐ Remove unknown linked devices
☐ Ask mobile operator about active forwarding
☐ Review Android app permissions
☐ Uninstall suspicious applications
☐ Never share OTPs with anyone
☐ Call bank if financial credentials were exposed
☐ Save screenshots and messages as evidence

## FINDINGS TABLE

FINDING | STATUS
₹500 reward claim | Reported
Admin dashboard access | Observed by tester
WhatsApp linking prompt | Reported
Call/message forwarding prompt | Reported
Actual account compromise | Unverified
Actual payment of ₹500 | Unverified
App operator identity | Unknown

## ABOUT RESEARCHER

🕵️

RAJ GAUTAM
Independent Digital Security Researcher

An independent effort to document suspicious digital services, investigate questionable application behaviour, and promote cybersecurity awareness.

🔗 GitHub: https://github.com/Rg100152

Disclaimer: This investigation is for educational awareness only. Observations come from a single testing session and may not represent the full behaviour of the application. No malicious files, phone numbers, or interception instructions are published.

## FOOTER

THE ₹500 TRAP
Independent Digital Safety Investigation
Research & Documentation: Raj Gautam

"Think Before You Trust. Verify Before You Connect."

© 2005 The ₹500 Trap (last updated 2025)
You are visitor number: 001337
Best viewed in 1024 × 768
Powered by HTML, CSS, and common sense
