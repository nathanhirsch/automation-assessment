# Automation Opportunity Assessment

A multi-step inbound lead tool built with Next.js, Claude, and Resend.

Visitors answer structured questions about their sales, pipeline, and operations workflows. Claude identifies their top automation opportunity, and the full assessment lands in your inbox via Resend.

## How it works

1. User fills in a gated form (name, email, company, role)
2. Four steps collect workflow context across sales, team/pipeline, and operations
3. On submit, Claude generates a 3-paragraph quick take pinpointing the highest-impact automation opportunity
4. The full form data and AI analysis are emailed to you via Resend
5. User sees the quick take on screen and can download it as PDF

## Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [Tailwind CSS](https://tailwindcss.com) v4
- [Anthropic SDK](https://github.com/anthropic-ai/anthropic-sdk-javascript) — `claude-sonnet-4-6`
- [Resend](https://resend.com) — transactional email

## Getting started

1. Clone the repo
2. Copy `.env.local.example` to `.env.local` and fill in your keys
3. Run `npm install && npm run dev`

## Environment variables

| Variable | Description |
|----------|-------------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key |
| `RESEND_API_KEY` | Your Resend API key |
| `RESEND_FROM_EMAIL` | Verified sender address, e.g. `Assessment <hello@yourdomain.com>` |
| `RECIPIENT_EMAIL` | Where completed assessments should be delivered |

> Never commit `.env.local`. It is listed in `.gitignore`.
