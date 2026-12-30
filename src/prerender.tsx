import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'

import { routes } from '@/config/routes'
import { site } from '@/config/site'
import i18n from '@/i18n'

import App from './App'

const { t } = i18n
const description = t('meta.description', { phone: site.phone.display })
const render = (location: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={location}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )

/** Used only by scripts/prerender.mjs during the build. */
export const pages = [
  {
    page: routes.home,
    file: 'index.html',
    title: t('meta.title'),
    description,
    html: render(routes.home),
  },
  {
    page: routes.legal,
    file: `${routes.legal.slice(1)}/index.html`,
    title: `${t('legal.title')} | ${t('meta.title')}`,
    description: t('legal.description'),
    html: render(routes.legal),
  },
  {
    page: '404',
    file: '404.html',
    title: `${t('notFound.title')} | ${t('meta.title')}`,
    description: t('notFound.text'),
    html: render('/404'),
  },
]

/** Tells search engines this is a local business. Only facts the site already shows. */
export const business = {
  '@context': 'https://schema.org',
  '@type': 'AutomotiveBusiness',
  name: t('meta.title'),
  description,
  telephone: site.phone.href.replace('tel:', ''),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.split(',')[0],
    addressLocality: 'Beograd',
    addressCountry: 'RS',
  },
  geo: { '@type': 'GeoCoordinates', ...site.spot },
}
