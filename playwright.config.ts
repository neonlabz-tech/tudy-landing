import { defineConfig } from "@playwright/test";
const appPort=Number(process.env.TEST_APP_PORT ?? 3010);
const fixturePort=Number(process.env.TEST_FIXTURE_PORT ?? 3011);
const baseURL="http://127.0.0.1:" + appPort;
const fixtureURL="http://127.0.0.1:" + fixturePort;
export default defineConfig({
  testDir:"./tests/e2e",
  timeout:45_000,
  retries:0,
  workers:2,
  use:{
    baseURL,
    trace:"retain-on-failure",
    ...(process.env.PLAYWRIGHT_CHANNEL ? {channel:process.env.PLAYWRIGHT_CHANNEL} : {}),
  },
  webServer:[
    {command:"node tests/fixtures/lead-receiver.mjs",url:fixtureURL + "/health",timeout:20_000,reuseExistingServer:false},
    {command:"node node_modules/next/dist/bin/next dev --hostname 127.0.0.1 --port " + appPort,url:baseURL,timeout:120_000,reuseExistingServer:false,
      env:{TUDY_E2E:"true",APP_URL:"https://portal.example.test",SITE_URL:"https://tudy.example.test",ENABLE_INDEXING:"true",LEAD_WEBHOOK_URL:fixtureURL + "/leads",LEAD_WEBHOOK_TOKEN:"sandbox-receiver-token",RATE_LIMIT_STORE_URL:fixtureURL + "/redis",RATE_LIMIT_STORE_TOKEN:"sandbox-redis-token"}},
  ],
});


