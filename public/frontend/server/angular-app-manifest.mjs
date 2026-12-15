
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: false,
  baseHref: '/',
  locale: undefined,
  routes: undefined,
  entryPointToBrowserMapping: {
  "src/app/pages/sidebar/coaches/coaches.ts": [
    "coaches-NC44NBSY.js",
    "chunk-SKVDHAIO.js",
    "chunk-ZT4MRWUN.js",
    "chunk-HT2LR2DM.js"
  ],
  "src/app/pages/sidebar/add-news/add-news.ts": [
    "add-news-ZLMBGIHY.js",
    "chunk-B6G2WDGZ.js",
    "chunk-SKVDHAIO.js",
    "chunk-HT2LR2DM.js"
  ],
  "src/app/pages/sidebar/schedule/schedule.ts": [
    "schedule-RG345XDM.js",
    "chunk-SKVDHAIO.js",
    "chunk-6HS2DRLD.js",
    "chunk-ZT4MRWUN.js",
    "chunk-OBC5STN4.js",
    "chunk-HT2LR2DM.js"
  ],
  "src/app/pages/sidebar/reports/reports.ts": [
    "reports-6X6CLU4Z.js",
    "chunk-SKVDHAIO.js",
    "chunk-HT2LR2DM.js"
  ],
  "src/app/pages/home/home.ts": [
    "home-3ANQXXKN.js",
    "chunk-B6G2WDGZ.js",
    "chunk-ZT4MRWUN.js",
    "chunk-HT2LR2DM.js"
  ],
  "src/app/pages/login/login.ts": [
    "login-HJND47RZ.js",
    "chunk-HT2LR2DM.js"
  ],
  "src/app/pages/registration/registration.ts": [
    "registration-6IE32WRO.js",
    "chunk-SKVDHAIO.js",
    "chunk-OBC5STN4.js",
    "chunk-HT2LR2DM.js"
  ],
  "src/app/pages/dashboard/dashboard.ts": [
    "dashboard-SGJQJW4L.js",
    "chunk-SKVDHAIO.js"
  ],
  "src/app/pages/sidebar/dashboard-home/dashboard-home.ts": [
    "dashboard-home-IGH55C3R.js"
  ],
  "src/app/pages/sidebar/user-configuration/user-configuration.ts": [
    "user-configuration-2SZKIOIC.js",
    "chunk-6HS2DRLD.js",
    "chunk-ZT4MRWUN.js",
    "chunk-HT2LR2DM.js"
  ],
  "src/app/pages/sidebar/class-configuration/class-configuration.ts": [
    "class-configuration-ASJSQYUM.js",
    "chunk-HT2LR2DM.js"
  ],
  "src/app/pages/sidebar/students/students.ts": [
    "students-IKFDHMIY.js",
    "chunk-OBC5STN4.js",
    "chunk-HT2LR2DM.js"
  ]
},
  assets: {
    'index.csr.html': {size: 8584, hash: '603655f5d1f9c40599ccc60d54443ad74d47d9ba5914ce980d648a0cff8cdc68', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 9124, hash: 'c8077ef1876fdb16643943c3078104ee4c16d0159e4bbfe76ef321117bc7d708', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)}
  },
};
