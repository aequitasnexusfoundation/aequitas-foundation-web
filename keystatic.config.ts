import React from 'react';
import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
    storage:
        process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === 'github'
            ? {
                kind: 'github',
                repo: {
                    owner: 'aequitasnexusfoundation',
                    name: 'aequitas-foundation-web',
                },
            }
            : {
                kind: 'local',
            },

    ui: {
        brand: {
            name: 'The Aequitas Nexus Foundation CMS',
            mark: () =>
                React.createElement('img', {
                    src: '/brand/universal-shield.svg',
                    alt: 'The Aequitas Nexus Foundation Universal Shield',
                    width: 24,
                    height: 24,
                }),
        },
    },

    singletons: {
        siteSettings: singleton({
            label: 'Global Site Settings & Contact',
            path: 'content/settings',
            schema: {
                foundationName: fields.text({
                    label: 'Legal Entity Name',
                    defaultValue: 'The Aequitas Nexus Foundation, Inc.',
                }),
                verifierUrl: fields.url({
                    label: 'Live Chain Verifier URL',
                    defaultValue: 'https://explorer.aequitasnexus.foundation',
                }),
                governanceRepoUrl: fields.url({
                    label: 'Public RFC & Governance Repository URL',
                    defaultValue: 'https://github.com/aequitasnexusfoundation/aequitas-governance',
                }),
                mailingAddress: fields.text({
                    label: 'Registered Mailing Address',
                    multiline: true,
                    defaultValue:
                        'The Aequitas Nexus Foundation, Inc.\n1000 N. West Street, Suite 1200\nWilmington, DE 19801',
                }),
                generalEmail: fields.text({
                    label: 'General Inquiries Email',
                    defaultValue: 'info@aequitasnexus.foundation',
                }),
                recordsEmail: fields.text({
                    label: 'Custodian of Records Email',
                    defaultValue: 'records@aequitasnexus.foundation',
                }),
                certifyEmail: fields.text({
                    label: 'Platform Certification Email',
                    defaultValue: 'certify@aequitasnexus.foundation',
                }),
                pressEmail: fields.text({
                    label: 'Media & Press Email',
                    defaultValue: 'press@aequitasnexus.foundation',
                }),
            },
        }),
    },

    collections: {
        pages: collection({
            label: 'Institutional Pages',
            slugField: 'title',
            path: 'content/pages/*',
            format: { contentField: 'body' },
            schema: {
                title: fields.slug({ name: { label: 'Page Title' } }),
                headline: fields.text({ label: 'Hero Headline' }),
                subheadline: fields.text({ label: 'Hero Subheadline', multiline: true }),
                navOrder: fields.integer({
                    label: 'Navigation Order (0 to hide from top nav)',
                    defaultValue: 0,
                }),
                body: fields.mdx({
                    label: 'Page Content',
                }),
            },
        }),

        governanceTracks: collection({
            label: '7 Governance Tracks',
            slugField: 'trackName',
            path: 'content/tracks/*',
            schema: {
                trackNumber: fields.integer({
                    label: 'Track Number (1-7)',
                    validation: { min: 1, max: 7 },
                }),
                trackName: fields.slug({ name: { label: 'Track Name' } }),
                summary: fields.text({ label: 'Plain-English Summary', multiline: true }),
                noticeRequirement: fields.text({
                    label: 'Default Notice Window (e.g., 14 Days / 60 Days)',
                }),
                ballotPrivacyMode: fields.select({
                    label: 'Ballot Privacy Mode',
                    options: [
                        { label: 'Secret Ballot (Zero-PII Decoupled)', value: 'secret' },
                        { label: 'Attributed Fiduciary Vote', value: 'attributed' },
                        { label: 'Public Notice / Registry Anchor', value: 'notice' },
                    ],
                    defaultValue: 'notice',
                }),
                statutoryExample: fields.text({
                    label: 'Statutory / MGC Use Case Example',
                    multiline: true,
                }),
            },
        }),

        governingDocuments: collection({
            label: 'Governing & Legal Documents',
            slugField: 'documentTitle',
            path: 'content/documents/*',
            schema: {
                documentTitle: fields.slug({ name: { label: 'Document Title' } }),
                category: fields.select({
                    label: 'Document Category',
                    options: [
                        { label: 'Corporate Charter & Bylaws', value: 'charter' },
                        { label: 'Neutrality & Conflict Policies', value: 'policy' },
                        { label: 'Platform Relayer & API Agreements', value: 'relayer' },
                    ],
                    defaultValue: 'charter',
                }),
                effectiveDate: fields.date({ label: 'Effective Date' }),
                description: fields.text({ label: 'Plain-English Description', multiline: true }),
                pdfFile: fields.file({
                    label: 'Upload PDF Document',
                    directory: 'public/docs',
                    publicPath: '/docs/',
                }),
            },
        }),

        feeSchedule: collection({
            label: 'Published Parity Write Fees',
            slugField: 'transactionType',
            path: 'content/fees/*',
            schema: {
                sortOrder: fields.integer({ label: 'Row Order', defaultValue: 1 }),
                transactionType: fields.slug({ name: { label: 'Transaction Type' } }),
                purposeAndTracks: fields.text({ label: 'Core Purpose & Covered Tracks' }),
                baseCostUsd: fields.text({ label: 'Base Cost (USD)' }),
            },
        }),
    },
});