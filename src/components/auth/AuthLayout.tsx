import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { redirectPathAfterSignIn } from '../../auth/redirect-after-sign-in'
import { useSession } from '../../hooks/useSession'
import { LoginEmblem, type LoginEmblemIcon } from './LoginEmblem'
import { OctetLogo } from '../brand/OctetLogo'

type AuthLayoutProps = {
  badge?: string
  title: string
  subtitle: string
  icon: LoginEmblemIcon
  children: ReactNode
}

export function AuthLayout({
  badge,
  title,
  subtitle,
  icon,
  children,
}: AuthLayoutProps) {
  const { status } = useSession()
  const location = useLocation()

  if (status === 'authenticated') {
    return <Navigate to={redirectPathAfterSignIn(location.state)} replace />
  }

  return (
    <div className="flex min-h-svh flex-col bg-white text-ink">
      <header className="px-6 py-7 sm:px-10">
        <OctetLogo />
      </header>
      <main className="flex flex-1 items-center justify-center px-6 pt-2 pb-24">
        <div className="flex w-full max-w-[400px] flex-col items-center gap-7 text-center">
          <LoginEmblem icon={icon} />
          <div className="motion-safe:animate-rise flex w-full flex-col gap-[22px]">
            <div className="flex flex-col gap-2">
              {badge && (
                <span className="self-center rounded-full bg-brand-soft px-2.5 py-[3px] text-[13px] font-medium text-brand">
                  {badge}
                </span>
              )}
              <h1 className="text-[30px] leading-[1.12] font-semibold tracking-[-0.035em]">
                {title}
              </h1>
              <p className="text-base text-ink-muted">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}
