// storage-adapter-import-placeholder
import {
  BannerTitle,
  CMSButton,
  CollectionList,
  EmphasizedList,
  EventTiles,
  HeroSpinner,
  HiddenTitle,
  IconList,
  ImageCallout,
  Metrics,
  OptimizedImage,
  PageTitle,
  RelatedCards,
  Section,
} from '@/blocks';
import { Events } from '@/collections/Events';
import { Media } from '@/collections/Media';
import { Pages } from '@/collections/Pages';
import { Users } from '@/collections/Users';
import { Footer } from '@/globals/Footer/config';
import { Header } from '@/globals/Header/config';
import { plugins } from '@/plugins';
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { nodemailerAdapter } from '@payloadcms/email-nodemailer';
import path from 'path';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { admin, nobody } from './access';
import { Form } from './blocks/Form/config';
import { ContactPortraits } from './collections/ContactPortraits';
import { Contacts } from './collections/Contacts';
import { Documents } from './collections/Documents';
import { EventCategories } from './collections/EventCategories';
import { HeroImages } from './collections/HeroImages';
import { LegalNotices } from './collections/LegalNotices';
import { Locations } from './collections/Locations';
import { OpraRequests } from './collections/OpraRequests';
import { Subfunds } from './collections/Subfunds';
import { defaultLexical } from './fields/DefaultLexical';
import { SiteSettings } from './globals/SiteSettings/config';
import { RESET_PASSWORD_PATH, SIGN_IN_PATH } from './lib/authPaths';
import { User } from './payload-types';
import { tasks } from './tasks';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Define the collections to be used in the Payload CMS configuration
const collections = [
  // Collections Group
  Pages,
  Subfunds,
  Events,
  LegalNotices,
  Locations,
  Contacts,
  // Media Group
  Media,
  Documents,
  HeroImages,
  ContactPortraits,
  // Values Collection Group
  OpraRequests,
  // Administration Group
  Users,
  EventCategories,
];

// Define the blocks to be used in the Payload CMS configuration
// We define all our blocks here so they can be used by reference
// Defining blocks multiple time can bloat the config and information sent to the client
// see https://payloadcms.com/docs/fields/blocks#block-references
const blocks = [
  BannerTitle,
  CMSButton,
  CollectionList,
  EmphasizedList,
  EventTiles,
  Form,
  HeroSpinner,
  HiddenTitle,
  IconList,
  ImageCallout,
  Metrics,
  OptimizedImage,
  PageTitle,
  RelatedCards,
  Section.Columns,
  Section.Content,
  Section.Root,
  Section.Title,
];

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
    timezones: {
      defaultTimezone: 'America/New_York',
    },
    routes: {
      login: SIGN_IN_PATH,
      forgot: RESET_PASSWORD_PATH,
    },
    components: {
      providers: ['@/providers/admin#AdminProviders'],
      views: {
        login: {
          Component: '@/admin/views/SignInView#SignInView',
          path: SIGN_IN_PATH,
        },
        forgot: {
          Component: '@/admin/views/ResetPasswordView#ResetPasswordView',
          path: RESET_PASSWORD_PATH,
        },
        analytics: {
          Component: '@/admin/views/PlausibleView#AnalyticsView',
          path: '/analytics',
        },
      },
      afterLogin: [{ path: '@/admin/components/AfterSignIn#AfterSignIn' }],
      afterNavLinks: [{ path: '@/admin/components/AfterNavLinks#AfterNavLinks' }],
      logout: { Button: '@/admin/components/Auth/LogoutButton#LogoutButton' },
    },
  },
  collections,
  globals: [Header, Footer, SiteSettings],
  blocks,
  editor: defaultLexical,
  secret: process.env.PAYLOAD_SECRET || '',
  localization: {
    locales: [
      {
        label: 'English',
        code: 'en',
      },
    ],
    defaultLocale: 'en',
  },
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
    connectOptions: {
      dbName: 'payload',
    },
  }),
  email: nodemailerAdapter({
    defaultFromAddress: 'noreply@njsig.org',
    defaultFromName: 'NJSIG',
    transportOptions: {
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    },
  }),
  jobs: {
    access: {
      cancel: admin,
      queue: admin,
      run: admin,
    },
    jobsCollectionOverrides: ({ defaultJobsCollection }) => {
      if (!defaultJobsCollection.admin) {
        defaultJobsCollection.admin = {};
      }

      defaultJobsCollection.admin.group = 'Administration';
      defaultJobsCollection.admin.defaultColumns = [
        'taskSlug',
        'queue',
        'waitUntil',
        'processing',
        'completedAt',
        'hasError',
      ];
      defaultJobsCollection.admin.hidden = ({ user }) => {
        if (!user) {
          return true;
        }

        return !(user as User).roles?.includes('admin');
      };

      if (!defaultJobsCollection.access) {
        defaultJobsCollection.access = {};
      }

      defaultJobsCollection.access.read = admin;
      defaultJobsCollection.access.create = nobody;
      defaultJobsCollection.access.update = nobody;
      defaultJobsCollection.access.delete = nobody;

      return defaultJobsCollection;
    },
    tasks: [...tasks],
    // Prefer running jobs using a bin script instead of the autoRun.
    // Use schedules jobs in the host environment to trigger the bin script.
    // Using cron on the host: `payload jobs:run --all-queues --handle-schedules`
    // Or starting in a container: `payload jobs:run --cron "* * * * *" --all-queues --handle-schedules`
  },
  sharp,
  plugins: [...plugins],
});
