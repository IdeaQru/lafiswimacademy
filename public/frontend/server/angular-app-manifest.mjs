
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: undefined,
  entryPointToBrowserMapping: {
  "src/app/pages/sidebar/coaches/coaches.ts": [
    "chunk-3OWQO75N.js",
    "chunk-BIOVGNQB.js",
    "chunk-VUCCQPML.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/sidebar/add-news/add-news.ts": [
    "chunk-BFZN7BZC.js",
    "chunk-R5EL3AIH.js",
    "chunk-BIOVGNQB.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/sidebar/schedule/schedule.ts": [
    "chunk-IXWNLMP6.js",
    "chunk-BIOVGNQB.js",
    "chunk-IHFAPKL4.js",
    "chunk-VUCCQPML.js",
    "chunk-3OFU67BU.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/sidebar/reports/reports.ts": [
    "chunk-DGGROVKF.js",
    "chunk-BIOVGNQB.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/home/home.ts": [
    "chunk-KVQPEBXT.js",
    "chunk-R5EL3AIH.js",
    "chunk-VUCCQPML.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/login/login.ts": [
    "chunk-PAV2HHGQ.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/registration/registration.ts": [
    "chunk-MTSBNOS4.js",
    "chunk-BIOVGNQB.js",
    "chunk-3OFU67BU.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/dashboard/dashboard.ts": [
    "chunk-NQBA4WB2.js",
    "chunk-BIOVGNQB.js"
  ],
  "src/app/pages/sidebar/dashboard-home/dashboard-home.ts": [
    "chunk-ICQDGTEN.js"
  ],
  "src/app/pages/sidebar/user-configuration/user-configuration.ts": [
    "chunk-SSXZV3QP.js",
    "chunk-IHFAPKL4.js",
    "chunk-VUCCQPML.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/sidebar/class-configuration/class-configuration.ts": [
    "chunk-NIRNAWNB.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/sidebar/students/students.ts": [
    "chunk-C2BIJJYP.js",
    "chunk-3OFU67BU.js",
    "chunk-L2J4P4TK.js"
  ]
},
  assets: {
    'index.csr.html': {size: 67667, hash: 'df4101d9b60a5c836ba2a6b57c3e3bf761424afd14b7eb1fcbce5b5a04b3b43a', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 9142, hash: '89afbf7b09e75e608be60a6e301e273813faf09fc6089522decfc8784955b455', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-FPDJAUOZ.css': {size: 110174, hash: 'iUxOX/xcFuo', text: () => import('./assets-chunks/styles-FPDJAUOZ_css.mjs').then(m => m.default)}
  },
};
