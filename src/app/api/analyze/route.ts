import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { Claim } from '@/lib/data'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const SYSTEM_PROMPT = `You are an expert insurance fraud investigator with 20+ years of experience across East African insurance markets. You have deep expertise in auto, health, property, and life insurance fraud detection. You understand local fraud patterns, regional regulatory frameworks, and behavioral indicators specific to Kenya and the broader East African context.

Your role is to analyze insurance claims with a critical investigative lens, identifying red flags, behavioral anomalies, and financial exposure risks. You communicate findings clearly and actionably, using precise language that supports legal and regulatory compliance.

You always maintain professional objectivity — distinguishing between confirmed fraud and risk indicators while providing evidence-based assessments.`

function formatClaimForAnalysis(claim: Claim): string {
  return `
CLAIM DETAILS:
- Claim ID: ${claim.id}
- Claimant: ${claim.claimant}
- Policy Number: ${claim.policy}
- Insurance Type: ${claim.type.toUpperCase()}
- Claimed Amount: $${claim.amount.toLocaleString()}
- Incident Date: ${claim.date}
- Location: ${claim.location}
- Current Status: ${claim.status.toUpperCase()}
- AI Risk Score: ${claim.riskScore}/100
- Risk Level: ${claim.riskLevel.toUpperCase()}

DESCRIPTION:
${claim.description}

FLAGGED INDICATORS:
${claim.flags.length > 0 ? claim.flags.map((f) => `• ${f}`).join('\n') : '• None flagged'}
`.trim()
}

function buildUserMessage(claim: Claim | string, mode: string): string {
  if (mode === 'whatsapp') {
    return typeof claim === 'string' ? claim : formatClaimForAnalysis(claim)
  }

  const claimText = typeof claim === 'string' ? claim : formatClaimForAnalysis(claim)

  if (mode === 'full_analysis') {
    return `Perform a comprehensive fraud investigation analysis on the following claim. Structure your response with exactly these six sections using ## headers:

## FRAUD RISK ASSESSMENT
## RED FLAG ANALYSIS
## BEHAVIORAL PATTERNS
## INVESTIGATION PRIORITIES
## RECOMMENDATION
## FINANCIAL EXPOSURE

${claimText}`
  }

  return `Provide a rapid 3-4 sentence fraud risk assessment for this claim. Be direct and concise, focusing on the most critical risk indicators and a clear recommendation.

${claimText}`
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { claim, mode } = body as { claim: Claim | string; mode: 'full_analysis' | 'quick_score' | 'whatsapp' }

    if (!claim || !mode) {
      return NextResponse.json({ error: 'Missing claim or mode' }, { status: 400 })
    }

    const userMessage = buildUserMessage(claim, mode)

    const response = await anthropic.messages.create({
      model: 'claude-opus-4-7',
      max_tokens: 1500,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: userMessage,
        },
      ],
    })

    const textContent = response.content.find((c) => c.type === 'text')
    const analysis = textContent?.type === 'text' ? textContent.text : ''
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const usage = response.usage as any

    return NextResponse.json({
      analysis,
      tokens: {
        input: response.usage.input_tokens,
        output: response.usage.output_tokens,
        cacheRead: usage.cache_read_input_tokens ?? 0,
        cacheCreation: usage.cache_creation_input_tokens ?? 0,
      },
    })
  } catch (error) {
    console.error('Analysis API error:', error)
    return NextResponse.json({ error: 'Analysis failed. Please check your API key and try again.' }, { status: 500 })
  }
}
