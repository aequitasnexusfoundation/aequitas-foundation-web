import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '@keystatic-config';

export const reader = createReader(process.cwd(), keystaticConfig);

export const DEFAULT_SITE_SETTINGS = {
  foundationName: 'The Aequitas Nexus Foundation, Inc.',
  verifierUrl: 'https://explorer.aequitasnexus.foundation',
  governanceRepoUrl:
    'https://github.com/aequitasnexusfoundation/aequitas-governance',
  mailingAddress:
    'The Aequitas Nexus Foundation, Inc.\n1000 N. West Street, Suite 1200\nWilmington, DE 19801',
  generalEmail: 'info@aequitasnexus.foundation',
  recordsEmail: 'records@aequitasnexus.foundation',
  certifyEmail: 'certify@aequitasnexus.foundation',
  pressEmail: 'press@aequitasnexus.foundation',
};

export async function getSiteSettings() {
  const settings = await reader.singletons.siteSettings.read();
  return {
    foundationName:
      settings?.foundationName || DEFAULT_SITE_SETTINGS.foundationName,
    verifierUrl: settings?.verifierUrl || DEFAULT_SITE_SETTINGS.verifierUrl,
    governanceRepoUrl:
      settings?.governanceRepoUrl || DEFAULT_SITE_SETTINGS.governanceRepoUrl,
    mailingAddress:
      settings?.mailingAddress || DEFAULT_SITE_SETTINGS.mailingAddress,
    generalEmail: settings?.generalEmail || DEFAULT_SITE_SETTINGS.generalEmail,
    recordsEmail: settings?.recordsEmail || DEFAULT_SITE_SETTINGS.recordsEmail,
    certifyEmail: settings?.certifyEmail || DEFAULT_SITE_SETTINGS.certifyEmail,
    pressEmail: settings?.pressEmail || DEFAULT_SITE_SETTINGS.pressEmail,
  };
}

export async function getGovernanceTracks() {
  const entries = await reader.collections.governanceTracks.all();
  return entries
    .map((entry) => ({
      slug: entry.slug,
      ...entry.entry,
    }))
    .sort((a, b) => (a.trackNumber ?? 99) - (b.trackNumber ?? 99));
}

export async function getGoverningDocuments() {
  const entries = await reader.collections.governingDocuments.all();
  return entries
    .map((entry) => ({
      slug: entry.slug,
      ...entry.entry,
    }))
    .sort((a, b) => (a.documentTitle ?? '').localeCompare(b.documentTitle ?? ''));
}

export async function getFeeSchedule() {
  const entries = await reader.collections.feeSchedule.all();
  return entries
    .map((entry) => ({
      slug: entry.slug,
      ...entry.entry,
    }))
    .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
}
