/**
 * The environment variables this module uses, shown on the `/environment` page.
 * Set `secret: true` for a value that must never be shown.
 */
const env = [
  {
    key: 'KYC_SYSTEM_USER',
    description: 'Email address of the user that verification workflows run as.',
    defaultValue: 'kyc@reactory.net',
  },
  {
    key: 'KYC_SYSTEM_PARTNER',
    description: 'Client key of the application that verification workflows run under.',
    defaultValue: 'reactory',
  },
  {
    key: 'ONFIDO_WEBHOOK_SECRET',
    description: 'Secret used to verify updates from Onfido.',
    secret: true,
  },
  {
    key: 'TRULIO_WEBHOOK_SECRET',
    description: 'Secret used to verify updates from Trulio.',
    secret: true,
  },
];

export default env;
