const fs = require('fs');
const path = require('path');

module.exports = (config, { isProd, isDev, isTest }) => {
  /**
   * Customize the webpack by modifying the config object.
   * Consult https://webpack.js.org/configuration for more information
   */

  if (isDev) {
    const accountSid = process.env.FLEX_APP_ACCOUNT_SID || '';
    const appConfigPath = path.resolve(__dirname, 'public/appConfig.js');
    const appConfigContent = `var appConfig = {
  pluginService: {
    enabled: true,
    url: '/plugins',
  },
  accountSid: '${accountSid}',
  ytica: false,
  logLevel: 'info',
  showSupervisorDesktopView: true,
};
`;
    fs.writeFileSync(appConfigPath, appConfigContent, 'utf-8');
  }

  return config;
}

