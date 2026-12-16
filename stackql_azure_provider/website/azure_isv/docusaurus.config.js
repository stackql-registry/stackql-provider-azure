import {themes as prismThemes} from 'prism-react-renderer';
import { createConfig, withStructuredData } from './.shared-config/index.js';
import { providerName, providerTitle } from './provider.js';

// withStructuredData: JSON-LD via @stackql/docusaurus-plugin-structured-data
// (the shared config README, "Structured data"). The landing page's front
// matter carries softwareApplication: true (headerContent1.txt).
const config = withStructuredData(createConfig({
  providerName,
  providerTitle,
  prismThemes,
  overrides: {
    // Docusaurus Faster (rspack + swc, via @docusaurus/faster), consistent
    // with the other provider microsites.
    future: {
      v4: true,
      faster: true,
      // Last-update dates per file (git log per page). Faster's default
      // eager strategy reads the whole history in one `git log
      // --name-status`, which on this repo exceeds Docusaurus's 20 MB buffer
      // and fails the build ("maxBuffer exceeded") in a full-history clone.
      experimental_vcs: 'default-v1',
    },
  },
}), { providerName, providerTitle });

// No "Last updated on ..." stamps here: Docusaurus derives them from
// git log --name-status over the whole repository, and this repo is a fork
// of the azure-sdk-for-python monorepo whose history overflows the buffer
// (MaxBufferError). The shared default (off) stays in force.

// All four Azure microsites are mastered in the stackql-provider-azure
// monorepo, so the shared config's providerRepo derivation
// (stackql-provider-<name-sans-underscores>) and its edit link do not apply.
config.projectName = 'stackql-provider-azure';
config.presets[0][1].docs.editUrl =
  'https://github.com/stackql-registry/stackql-provider-azure/edit/stackql-provider/stackql_azure_provider/website/azure_isv/';

// withStructuredData names the source repository after the provider
// (stackql-provider-<name>); this site is built from stackql-provider-azure.
config.themeConfig.structuredData.softwareSourceCode = {
  ...config.themeConfig.structuredData.softwareSourceCode,
  name: 'stackql-provider-azure',
  codeRepository: 'https://github.com/stackql-registry/stackql-provider-azure',
};

// Answer engine optimisation: llms.txt / llms-full.txt and Markdown
// companion files for the docs, via @stackql/docusaurus-plugin-aeo. The
// shared config does not wire it yet; the registration follows
// stackql-deploy-rs.
config.plugins = [
  ...(config.plugins || []),
  [
    '@stackql/docusaurus-plugin-aeo',
    {
      llmsTxt: {
        header: 'The StackQL azure_isv provider: SQL access to independent software vendor (ISV) services on Microsoft Azure - query, provision and manage partner resources such as Confluent, Databricks, Datadog, Elastic, MongoDB Atlas and Pinecone on Azure.',
        instanceSections: {
          'docusaurus-plugin-content-docs@default': { title: 'Documentation', order: 1 },
        },
      },
    },
  ],
  // The stackql-deploy template menu on resource pages, beside the Ask AI
  // button at the right of the breadcrumb row (desktop only). It provides
  // the breadcrumb row and renders the AEO plugin's Ask AI button in it, so
  // it is listed after that plugin (the build fails otherwise).
  '@stackql/docusaurus-plugin-stackql-deploy-template',
];

// Use the locally vendored registry-branded logos (STACKQL>> | REGISTRY)
// instead of the shared config's hotlinked main-site wordmark -
// self-contained assets, no cross-origin fetch. global.css swaps in the
// -mobile variants below 996px.
const registryLogo = {
  alt: 'StackQL',
  href: '/',
  src: 'img/stackql-registry-logo.svg',
  srcDark: 'img/stackql-registry-logo-white.svg',
};
config.themeConfig.navbar.logo = { ...registryLogo };
config.themeConfig.footer.logo = { ...registryLogo };

// URL form. Keep the Docusaurus default (pages emitted as <route>/index.html)
// regardless of the shared config's trailingSlash setting, so GitHub Pages
// serves both /services/x/y and /services/x/y/. A trailingSlash: false site
// emits <route>.html instead, which returns 404 for the trailing-slash URL.
delete config.trailingSlash;

export default config;
