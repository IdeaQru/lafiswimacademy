
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: false,
  baseHref: '/',
  locale: undefined,
  routes: undefined,
  entryPointToBrowserMapping: {
  "src/app/pages/sidebar/coaches/coaches.ts": [
    "coaches-TTNDXIYK.js",
    "chunk-MWN2I24X.js",
    "chunk-COF35MU7.js",
    "chunk-QMP6DZHR.js"
  ],
  "src/app/pages/sidebar/add-news/add-news.ts": [
    "add-news-YVDOARV5.js",
    "chunk-PU6AKU52.js",
    "chunk-MWN2I24X.js",
    "chunk-QMP6DZHR.js"
  ],
  "src/app/pages/sidebar/schedule/schedule.ts": [
    "schedule-7AGQXFUL.js",
    "chunk-MWN2I24X.js",
    "chunk-6BPSHKJZ.js",
    "chunk-COF35MU7.js",
    "chunk-UHCXVLBW.js",
    "chunk-QMP6DZHR.js"
  ],
  "src/app/pages/sidebar/reports/reports.ts": [
    "reports-VIVZVGZT.js",
    "chunk-MWN2I24X.js",
    "chunk-QMP6DZHR.js"
  ],
  "src/app/pages/home/home.ts": [
    "home-GF5OIOQH.js",
    "chunk-PU6AKU52.js",
    "chunk-COF35MU7.js",
    "chunk-QMP6DZHR.js"
  ],
  "src/app/pages/login/login.ts": [
    "login-KQZGLPBZ.js",
    "chunk-QMP6DZHR.js"
  ],
  "src/app/pages/registration/registration.ts": [
    "registration-DR6DQUZM.js",
    "chunk-MWN2I24X.js",
    "chunk-UHCXVLBW.js",
    "chunk-QMP6DZHR.js"
  ],
  "src/app/pages/dashboard/dashboard.ts": [
    "dashboard-IJS6YI2G.js",
    "chunk-MWN2I24X.js"
  ],
  "src/app/pages/sidebar/dashboard-home/dashboard-home.ts": [
    "dashboard-home-I5SSAD3S.js"
  ],
  "src/app/pages/sidebar/user-configuration/user-configuration.ts": [
    "user-configuration-IPXN3FC6.js",
    "chunk-6BPSHKJZ.js",
    "chunk-COF35MU7.js",
    "chunk-QMP6DZHR.js"
  ],
  "src/app/pages/sidebar/class-configuration/class-configuration.ts": [
    "class-configuration-CYD7K2KH.js",
    "chunk-QMP6DZHR.js"
  ],
  "src/app/pages/sidebar/students/students.ts": [
    "students-3Q6WOF3P.js",
    "chunk-UHCXVLBW.js",
    "chunk-QMP6DZHR.js"
  ]
},
  assets: {
    'index.csr.html': {size: 8584, hash: '60253631ac2f878b169fab7bea3efc513983e0c764f9aecee34ad77c41cb80e5', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 9124, hash: 'bd4b24c90805ef24522f62531ee3e1dc5c5c635691548a65f25100da4660fcc2', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)}
  },
};
