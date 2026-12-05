/**
 * PROJECT WIRING: layout, 404 page and route id → page component (src/routes.ts).
 * The contact page (form code) is split into its own chunk.
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { CompanyPage } from '../pages/Company'
import { ContactPage } from '../pages/Contact'
import { ContractsPage } from '../pages/Contracts'
import { HomePage } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { PrivacyPage } from '../pages/Privacy'
import { BusPage, HeavyPage, MachinesPage } from '../pages/ServiceDetail'
import { ServicesPage } from '../pages/Services'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound

export const pages: Record<string, ComponentType> = {
  home: HomePage,
  services: ServicesPage,
  'service-heavy': HeavyPage,
  'service-bus': BusPage,
  'service-machines': MachinesPage,
  contracts: ContractsPage,
  company: CompanyPage,
  contact: ContactPage,
  privacy: PrivacyPage,
}
