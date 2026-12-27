'use server'

import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { rateLimit } from '@/lib/rateLimit'
import {
  ANALYTICS_ADMIN_COOKIE,
  ANALYTICS_ADMIN_MAX_AGE_SEC,
  analyticsAdminConfigured,
  passwordsMatch,
  signAnalyticsAdminCookie,
} from '@/lib/funnel/admin-auth'

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/admin',
    maxAge,
  }
}

export async function loginAnalyticsAdmin(formData: FormData) {
  const configured = process.env.ANALYTICS_DASHBOARD_PASSWORD?.trim() ?? ''
  if (!analyticsAdminConfigured()) {
    redirect('/admin/analytics?notice=missing')
  }
  const headerStore = await headers()
  const forwarded = headerStore.get('x-forwarded-for')
  const ip = forwarded?.split(',')[0]?.trim() || headerStore.get('x-real-ip') || 'unknown'
  if (!rateLimit(`analytics-admin:${ip}`)) {
    redirect('/admin/analytics?notice=limited')
  }
  const password = String(formData.get('password') ?? '')
  if (!(await passwordsMatch(password, configured))) {
    redirect('/admin/analytics?notice=denied')
  }
  const jar = await cookies()
  jar.set(ANALYTICS_ADMIN_COOKIE, await signAnalyticsAdminCookie(), cookieOptions(ANALYTICS_ADMIN_MAX_AGE_SEC))
  redirect('/admin/analytics')
}

export async function logoutAnalyticsAdmin() {
  const jar = await cookies()
  jar.set(ANALYTICS_ADMIN_COOKIE, '', cookieOptions(0))
  redirect('/admin/analytics')
}
