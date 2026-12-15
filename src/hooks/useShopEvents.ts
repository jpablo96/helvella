import { useEffect, useRef } from 'react'
import { PAGES } from '../data/seo'
import { WHATSAPP_URL } from '../data/contact'

type EventName = 'view_catalog' | 'open_gallery_item' | 'click_whatsapp'
const routes = new Set<string>(Object.values(PAGES).map((page) => page.path))

function source() {
  const utm = new URLSearchParams(location.search).get('utm_source')?.toLowerCase()
  if (utm && ['instagram', 'facebook', 'tiktok', 'google', 'whatsapp'].includes(utm)) return utm
  const host = document.referrer ? new URL(document.referrer).hostname : ''
  if (!host) return 'direct'
  if (host === location.hostname) return 'internal'
  return ['instagram', 'facebook', 'tiktok', 'google', 'whatsapp'].find(
    (site) => host.endsWith('.' + site + '.com') || host === site + '.com',
  ) ?? 'referral'
}

// Cloudflare's injected beacon handles page views. Only send shop actions here.
let channel: string | undefined
export function track(event: EventName, section: string, item = '') {
  const path = location.pathname
  if (!routes.has(path)) return
  const detail = { event, path, section, item, channel: channel ??= source() }
  window.dispatchEvent(new CustomEvent('helvella:shop', { detail }))
  if (import.meta.env.VITE_SHOP_EVENTS === 'true') {
    void fetch('/api/shop', {
      method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(detail),
    }).catch(() => { /* A failed metric must not block ordering. */ })
  }
}

export function useShopEvents(pathname: string) {
  const last = useRef('')
  useEffect(() => {
    channel ??= source()
    if (last.current !== pathname && pathname === PAGES.catalog.path) track('view_catalog', 'catalogo')
    last.current = pathname
  }, [pathname])

  useEffect(() => {
    function follow(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a') : null
      if (!link || link.href.split('?')[0] !== WHATSAPP_URL || event.defaultPrevented) return
      const section = link.closest<HTMLElement>('[data-section]')?.dataset.section
        ?? (link.closest('footer') ? 'pie' : 'flotante')
      track('click_whatsapp', section, link.closest<HTMLElement>('[data-item]')?.dataset.item)
    }
    document.addEventListener('click', follow)
    return () => document.removeEventListener('click', follow)
  }, [])
}
