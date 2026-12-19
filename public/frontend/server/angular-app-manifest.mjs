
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
    "chunk-PHO736YO.js",
    "chunk-BIOVGNQB.js",
    "chunk-IHFAPKL4.js",
    "chunk-VUCCQPML.js",
    "chunk-IR6DFS3G.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/sidebar/reports/reports.ts": [
    "chunk-M3UJDHA6.js",
    "chunk-BIOVGNQB.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/home/home.ts": [
    "chunk-3UTZYHJ2.js",
    "chunk-R5EL3AIH.js",
    "chunk-VUCCQPML.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/login/login.ts": [
    "chunk-KW3ERYZ2.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/registration/registration.ts": [
    "chunk-A5UUWH2D.js",
    "chunk-BIOVGNQB.js",
    "chunk-IR6DFS3G.js",
    "chunk-L2J4P4TK.js"
  ],
  "src/app/pages/dashboard/dashboard.ts": [
    "chunk-WKY6XJR2.js",
    "chunk-BIOVGNQB.js"
  ],
  "src/app/pages/sidebar/dashboard-home/dashboard-home.ts": [
    "chunk-QOYH6BI3.js"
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
    "chunk-4DG7XK2X.js",
    "chunk-IR6DFS3G.js",
    "chunk-L2J4P4TK.js"
  ]
},
  assets: {
    'index.csr.html': {size: 67667, hash: '5c8ae382678c80e7d4fe82097b7c5888a02233704e7e524698cc1ec12a58ceb4', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 9142, hash: '7369001f9d6c95cef9ec33c26b6860a1e79c5ae2a80a0676f2bc97d971c6b454', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-FPDJAUOZ.css': {size: 110174, hash: 'iUxOX/xcFuo', text: () => import('./assets-chunks/styles-FPDJAUOZ_css.mjs').then(m => m.default)}
  },
};
