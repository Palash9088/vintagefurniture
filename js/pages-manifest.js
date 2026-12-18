/**
 * Shared page manifest for integration test fixtures.
 * Regenerate: node scripts/generate-pages-manifest.js
 */
window.PAGE_MANIFEST = {
  environments: [
  {
    "id": "vwo",
    "label": "VWO (Root)",
    "order": 1,
    "smartCode": "SmartCode 2.2 with VWO"
  },
  {
    "id": "smartcode3vwo",
    "label": "VWO V3",
    "order": 2,
    "smartCode": "SmartCode 3.0 with VWO"
  },
  {
    "id": "abtasty",
    "label": "AB Tasty",
    "order": 3,
    "smartCode": "AB Tasty + VWO"
  },
  {
    "id": "codewingify",
    "label": "Wingify",
    "order": 4,
    "smartCode": "Wingify SmartCode 2.2"
  },
  {
    "id": "smartcode3wingify",
    "label": "Wingify V3",
    "order": 5,
    "smartCode": "SmartCode 3.0 with Wingify"
  }
],
  categories: [
  {
    "id": "tag_managers",
    "label": "Tag Managers & Data Layer"
  },
  {
    "id": "product_analytics",
    "label": "Product Analytics"
  },
  {
    "id": "session_replay",
    "label": "Session Replay & UX"
  },
  {
    "id": "cdp_identity",
    "label": "CDP & Identity"
  },
  {
    "id": "marketing_automation",
    "label": "Marketing Automation"
  },
  {
    "id": "adobe",
    "label": "Adobe Stack"
  },
  {
    "id": "matomo_privacy",
    "label": "Matomo & Privacy Analytics"
  },
  {
    "id": "test_edge",
    "label": "Test & Edge Cases"
  },
  {
    "id": "utility",
    "label": "Utility"
  },
  {
    "id": "other",
    "label": "Other Integrations"
  }
],
  pages: [
  {
    "url": "6sense.html",
    "name": "6sense",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "6senserandom.html",
    "name": "6senserandom",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "abtasty.html",
    "name": "abtasty",
    "environment": "abtasty",
    "category": "utility"
  },
  {
    "url": "abtasty/abt-vwo-legacy-account.html",
    "name": "abtasty / abt-vwo-legacy-account",
    "environment": "abtasty",
    "category": "test_edge"
  },
  {
    "url": "abtasty/abtadvalo.html",
    "name": "abtasty / abtadvalo",
    "environment": "abtasty",
    "category": "other"
  },
  {
    "url": "abtasty/abtair360.html",
    "name": "abtasty / abtair360",
    "environment": "abtasty",
    "category": "cdp_identity"
  },
  {
    "url": "abtasty/abtall.html",
    "name": "abtasty / abtall",
    "environment": "abtasty",
    "category": "other"
  },
  {
    "url": "abtasty/abtamplitude.html",
    "name": "abtasty / abtamplitude",
    "environment": "abtasty",
    "category": "product_analytics"
  },
  {
    "url": "abtasty/abtanil.html",
    "name": "abtasty / abtanil",
    "environment": "abtasty",
    "category": "other"
  },
  {
    "url": "abtasty/abtclarity.html",
    "name": "abtasty / abtclarity",
    "environment": "abtasty",
    "category": "session_replay"
  },
  {
    "url": "abtasty/abtcontentsquare.html",
    "name": "abtasty / abtcontentsquare",
    "environment": "abtasty",
    "category": "session_replay"
  },
  {
    "url": "abtasty/abtdatalayersetup.html",
    "name": "abtasty / abtdatalayersetup",
    "environment": "abtasty",
    "category": "tag_managers"
  },
  {
    "url": "abtasty/abteulerian.html",
    "name": "abtasty / abteulerian",
    "environment": "abtasty",
    "category": "matomo_privacy"
  },
  {
    "url": "abtasty/abtfullstory.html",
    "name": "abtasty / abtfullstory",
    "environment": "abtasty",
    "category": "session_replay"
  },
  {
    "url": "abtasty/abtglassbox.html",
    "name": "abtasty / abtglassbox",
    "environment": "abtasty",
    "category": "session_replay"
  },
  {
    "url": "abtasty/abtgtagsetup.html",
    "name": "abtasty / abtgtagsetup",
    "environment": "abtasty",
    "category": "tag_managers"
  },
  {
    "url": "abtasty/abtheap.html",
    "name": "abtasty / abtheap",
    "environment": "abtasty",
    "category": "product_analytics"
  },
  {
    "url": "abtasty/abthotjar.html",
    "name": "abtasty / abthotjar",
    "environment": "abtasty",
    "category": "session_replay"
  },
  {
    "url": "abtasty/abthubspot.html",
    "name": "abtasty / abthubspot",
    "environment": "abtasty",
    "category": "marketing_automation"
  },
  {
    "url": "abtasty/abtintegrationstaging.html",
    "name": "abtasty / abtintegrationstaging",
    "environment": "abtasty",
    "category": "other"
  },
  {
    "url": "abtasty/abtklaviyo.html",
    "name": "abtasty / abtklaviyo",
    "environment": "abtasty",
    "category": "marketing_automation"
  },
  {
    "url": "abtasty/abtmatomo.html",
    "name": "abtasty / abtmatomo",
    "environment": "abtasty",
    "category": "matomo_privacy"
  },
  {
    "url": "abtasty/abtmixpanel.html",
    "name": "abtasty / abtmixpanel",
    "environment": "abtasty",
    "category": "product_analytics"
  },
  {
    "url": "abtasty/abtmparticle.html",
    "name": "abtasty / abtmparticle",
    "environment": "abtasty",
    "category": "cdp_identity"
  },
  {
    "url": "abtasty/abtnitish.html",
    "name": "abtasty / abtnitish",
    "environment": "abtasty",
    "category": "other"
  },
  {
    "url": "abtasty/abtpiano.html",
    "name": "abtasty / abtpiano",
    "environment": "abtasty",
    "category": "session_replay"
  },
  {
    "url": "abtasty/abtpiwik.html",
    "name": "abtasty / abtpiwik",
    "environment": "abtasty",
    "category": "matomo_privacy"
  },
  {
    "url": "abtasty/abtquantummetricinterceptor.html",
    "name": "abtasty / abtquantummetricinterceptor",
    "environment": "abtasty",
    "category": "session_replay"
  },
  {
    "url": "abtasty/abtsegmentpush.html",
    "name": "abtasty / abtsegmentpush",
    "environment": "abtasty",
    "category": "cdp_identity"
  },
  {
    "url": "abtasty/abtsfmc.html",
    "name": "abtasty / abtsfmc",
    "environment": "abtasty",
    "category": "marketing_automation"
  },
  {
    "url": "abtasty/abttealium.html",
    "name": "abtasty / abttealium",
    "environment": "abtasty",
    "category": "tag_managers"
  },
  {
    "url": "abtasty/abtysance.html",
    "name": "abtasty / abtysance",
    "environment": "abtasty",
    "category": "other"
  },
  {
    "url": "abtasty/fullmigration.html",
    "name": "abtasty / fullmigration",
    "environment": "abtasty",
    "category": "other"
  },
  {
    "url": "abtasty/heapdev.html",
    "name": "abtasty / heapdev",
    "environment": "abtasty",
    "category": "product_analytics"
  },
  {
    "url": "abtasty/hybridcombinedmode.html",
    "name": "abtasty / hybridcombinedmode",
    "environment": "abtasty",
    "category": "other"
  },
  {
    "url": "adobe.html",
    "name": "adobe",
    "environment": "vwo",
    "category": "adobe"
  },
  {
    "url": "adobe-adc.html",
    "name": "adobe-adc",
    "environment": "vwo",
    "category": "adobe"
  },
  {
    "url": "adobe-aep.html",
    "name": "adobe-aep",
    "environment": "vwo",
    "category": "adobe"
  },
  {
    "url": "air360.html",
    "name": "air360",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "albacross.html",
    "name": "albacross",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "albacross1.html",
    "name": "albacross1",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "albacrossrandom.html",
    "name": "albacrossrandom",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "amplitude.html",
    "name": "amplitude",
    "environment": "vwo",
    "category": "product_analytics"
  },
  {
    "url": "bodytag.html",
    "name": "bodytag",
    "environment": "vwo",
    "category": "test_edge"
  },
  {
    "url": "both.html",
    "name": "both",
    "environment": "vwo",
    "category": "test_edge"
  },
  {
    "url": "braze.html",
    "name": "braze",
    "environment": "vwo",
    "category": "marketing_automation"
  },
  {
    "url": "carrotlayersetup.html",
    "name": "carrotlayersetup",
    "environment": "vwo",
    "category": "other"
  },
  {
    "url": "clarity.html",
    "name": "clarity",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "clearbit.html",
    "name": "clearbit",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "clearbit1.html",
    "name": "clearbit1",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "clearbitrandom.html",
    "name": "clearbitrandom",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "clearbitstatic.html",
    "name": "clearbitstatic",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "clevertap.html",
    "name": "clevertap",
    "environment": "vwo",
    "category": "marketing_automation"
  },
  {
    "url": "codewingify/6sense.html",
    "name": "codewingify / 6sense",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/6senserandom.html",
    "name": "codewingify / 6senserandom",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/abtasty.html",
    "name": "codewingify / abtasty",
    "environment": "codewingify",
    "category": "utility"
  },
  {
    "url": "codewingify/adobe.html",
    "name": "codewingify / adobe",
    "environment": "codewingify",
    "category": "adobe"
  },
  {
    "url": "codewingify/adobe-adc.html",
    "name": "codewingify / adobe-adc",
    "environment": "codewingify",
    "category": "adobe"
  },
  {
    "url": "codewingify/adobe-aep.html",
    "name": "codewingify / adobe-aep",
    "environment": "codewingify",
    "category": "adobe"
  },
  {
    "url": "codewingify/air360.html",
    "name": "codewingify / air360",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/albacross.html",
    "name": "codewingify / albacross",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/albacross1.html",
    "name": "codewingify / albacross1",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/albacrossrandom.html",
    "name": "codewingify / albacrossrandom",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/amplitude.html",
    "name": "codewingify / amplitude",
    "environment": "codewingify",
    "category": "product_analytics"
  },
  {
    "url": "codewingify/bodytag.html",
    "name": "codewingify / bodytag",
    "environment": "codewingify",
    "category": "test_edge"
  },
  {
    "url": "codewingify/both.html",
    "name": "codewingify / both",
    "environment": "codewingify",
    "category": "test_edge"
  },
  {
    "url": "codewingify/braze.html",
    "name": "codewingify / braze",
    "environment": "codewingify",
    "category": "marketing_automation"
  },
  {
    "url": "codewingify/carrotlayersetup.html",
    "name": "codewingify / carrotlayersetup",
    "environment": "codewingify",
    "category": "other"
  },
  {
    "url": "codewingify/clarity.html",
    "name": "codewingify / clarity",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/clearbit.html",
    "name": "codewingify / clearbit",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/clearbit1.html",
    "name": "codewingify / clearbit1",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/clearbitrandom.html",
    "name": "codewingify / clearbitrandom",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/clearbitstatic.html",
    "name": "codewingify / clearbitstatic",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/clevertap.html",
    "name": "codewingify / clevertap",
    "environment": "codewingify",
    "category": "marketing_automation"
  },
  {
    "url": "codewingify/commandersact.html",
    "name": "codewingify / commandersact",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/contact.html",
    "name": "codewingify / contact",
    "environment": "codewingify",
    "category": "utility"
  },
  {
    "url": "codewingify/contentsquare.html",
    "name": "codewingify / contentsquare",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/datalayersetup.html",
    "name": "codewingify / datalayersetup",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/demandbase.html",
    "name": "codewingify / demandbase",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/demandbaserandom.html",
    "name": "codewingify / demandbaserandom",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/eulerian.html",
    "name": "codewingify / eulerian",
    "environment": "codewingify",
    "category": "matomo_privacy"
  },
  {
    "url": "codewingify/eulerianold.html",
    "name": "codewingify / eulerianold",
    "environment": "codewingify",
    "category": "matomo_privacy"
  },
  {
    "url": "codewingify/eventbasedgtm.html",
    "name": "codewingify / eventbasedgtm",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/eventjourney.html",
    "name": "codewingify / eventjourney",
    "environment": "codewingify",
    "category": "test_edge"
  },
  {
    "url": "codewingify/factorsai.html",
    "name": "codewingify / factorsai",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/fullstory.html",
    "name": "codewingify / fullstory",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/fullstorycargo.html",
    "name": "codewingify / fullstorycargo",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/fullstorysandbox.html",
    "name": "codewingify / fullstorysandbox",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/ga4viagtm.html",
    "name": "codewingify / ga4viagtm",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/glassbox.html",
    "name": "codewingify / glassbox",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/gtagecom.html",
    "name": "codewingify / gtagecom",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/gtagsetup.html",
    "name": "codewingify / gtagsetup",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/gtm.html",
    "name": "codewingify / gtm",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/gtmwithcookie.html",
    "name": "codewingify / gtmwithcookie",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/gtmwithoutsmartcode.html",
    "name": "codewingify / gtmwithoutsmartcode",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/heap.html",
    "name": "codewingify / heap",
    "environment": "codewingify",
    "category": "product_analytics"
  },
  {
    "url": "codewingify/heapdev.html",
    "name": "codewingify / heapdev",
    "environment": "codewingify",
    "category": "product_analytics"
  },
  {
    "url": "codewingify/hotjar.html",
    "name": "codewingify / hotjar",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/hubspot.html",
    "name": "codewingify / hubspot",
    "environment": "codewingify",
    "category": "marketing_automation"
  },
  {
    "url": "codewingify/hubspottest.html",
    "name": "codewingify / hubspottest",
    "environment": "codewingify",
    "category": "marketing_automation"
  },
  {
    "url": "codewingify/kissmetrics.html",
    "name": "codewingify / kissmetrics",
    "environment": "codewingify",
    "category": "product_analytics"
  },
  {
    "url": "codewingify/klaviyo.html",
    "name": "codewingify / klaviyo",
    "environment": "codewingify",
    "category": "marketing_automation"
  },
  {
    "url": "codewingify/klaviyoautomation.html",
    "name": "codewingify / klaviyoautomation",
    "environment": "codewingify",
    "category": "marketing_automation"
  },
  {
    "url": "codewingify/lytics.html",
    "name": "codewingify / lytics",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/marketo.html",
    "name": "codewingify / marketo",
    "environment": "codewingify",
    "category": "marketing_automation"
  },
  {
    "url": "codewingify/matomo.html",
    "name": "codewingify / matomo",
    "environment": "codewingify",
    "category": "matomo_privacy"
  },
  {
    "url": "codewingify/matomocloudfree.html",
    "name": "codewingify / matomocloudfree",
    "environment": "codewingify",
    "category": "matomo_privacy"
  },
  {
    "url": "codewingify/matomovwo.html",
    "name": "codewingify / matomovwo",
    "environment": "codewingify",
    "category": "matomo_privacy"
  },
  {
    "url": "codewingify/mixpanel.html",
    "name": "codewingify / mixpanel",
    "environment": "codewingify",
    "category": "product_analytics"
  },
  {
    "url": "codewingify/mixpanelintegrations.html",
    "name": "codewingify / mixpanelintegrations",
    "environment": "codewingify",
    "category": "product_analytics"
  },
  {
    "url": "codewingify/moengage.html",
    "name": "codewingify / moengage",
    "environment": "codewingify",
    "category": "marketing_automation"
  },
  {
    "url": "codewingify/mouseflow.html",
    "name": "codewingify / mouseflow",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/mparticle.html",
    "name": "codewingify / mparticle",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/mparticlewithoutvwo.html",
    "name": "codewingify / mparticlewithoutvwo",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/pendoanalytics.html",
    "name": "codewingify / pendoanalytics",
    "environment": "codewingify",
    "category": "product_analytics"
  },
  {
    "url": "codewingify/piano.html",
    "name": "codewingify / piano",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/piwik.html",
    "name": "codewingify / piwik",
    "environment": "codewingify",
    "category": "matomo_privacy"
  },
  {
    "url": "codewingify/quantummetric.html",
    "name": "codewingify / quantummetric",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/quantummetricinterceptor.html",
    "name": "codewingify / quantummetricinterceptor",
    "environment": "codewingify",
    "category": "session_replay"
  },
  {
    "url": "codewingify/quin.html",
    "name": "codewingify / quin",
    "environment": "codewingify",
    "category": "utility"
  },
  {
    "url": "codewingify/rudderstack.html",
    "name": "codewingify / rudderstack",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/rudderstackwithoutvwo.html",
    "name": "codewingify / rudderstackwithoutvwo",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/segmentpush.html",
    "name": "codewingify / segmentpush",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/segmentpushwithoutvwo.html",
    "name": "codewingify / segmentpushwithoutvwo",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/segmentvwotesting.html",
    "name": "codewingify / segmentvwotesting",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/sfmc.html",
    "name": "codewingify / sfmc",
    "environment": "codewingify",
    "category": "marketing_automation"
  },
  {
    "url": "codewingify/snowplowv2.html",
    "name": "codewingify / snowplowv2",
    "environment": "codewingify",
    "category": "matomo_privacy"
  },
  {
    "url": "codewingify/snowplowv3.html",
    "name": "codewingify / snowplowv3",
    "environment": "codewingify",
    "category": "matomo_privacy"
  },
  {
    "url": "codewingify/tealium.html",
    "name": "codewingify / tealium",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/tealiumtag.html",
    "name": "codewingify / tealiumtag",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/tealiumwithoutvwo.html",
    "name": "codewingify / tealiumwithoutvwo",
    "environment": "codewingify",
    "category": "tag_managers"
  },
  {
    "url": "codewingify/timezonecalc.html",
    "name": "codewingify / timezonecalc",
    "environment": "codewingify",
    "category": "test_edge"
  },
  {
    "url": "codewingify/vwosupporthubspot.html",
    "name": "codewingify / vwosupporthubspot",
    "environment": "codewingify",
    "category": "utility"
  },
  {
    "url": "codewingify/woopra.html",
    "name": "codewingify / woopra",
    "environment": "codewingify",
    "category": "other"
  },
  {
    "url": "codewingify/zeotap.html",
    "name": "codewingify / zeotap",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/zoominfo.html",
    "name": "codewingify / zoominfo",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/zoominfo1.html",
    "name": "codewingify / zoominfo1",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "codewingify/zoominforandom.html",
    "name": "codewingify / zoominforandom",
    "environment": "codewingify",
    "category": "cdp_identity"
  },
  {
    "url": "commandersact.html",
    "name": "commandersact",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "contact.html",
    "name": "contact",
    "environment": "vwo",
    "category": "utility"
  },
  {
    "url": "contentsquare.html",
    "name": "contentsquare",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "datalayersetup.html",
    "name": "datalayersetup",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "datalayertesting.html",
    "name": "datalayertesting",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "demandbase.html",
    "name": "demandbase",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "demandbaserandom.html",
    "name": "demandbaserandom",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "ecom/index.html",
    "name": "ecom / lumen-oak",
    "environment": "vwo",
    "category": "other"
  },
  {
    "url": "eulerian.html",
    "name": "eulerian",
    "environment": "vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "eulerianold.html",
    "name": "eulerianold",
    "environment": "vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "eventbasedgtm.html",
    "name": "eventbasedgtm",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "eventjourney.html",
    "name": "eventjourney",
    "environment": "vwo",
    "category": "test_edge"
  },
  {
    "url": "factorsai.html",
    "name": "factorsai",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "fullstory.html",
    "name": "fullstory",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "fullstorycargo.html",
    "name": "fullstorycargo",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "fullstorysandbox.html",
    "name": "fullstorysandbox",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "ga4viagtm.html",
    "name": "ga4viagtm",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "glassbox.html",
    "name": "glassbox",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "gtagecom.html",
    "name": "gtagecom",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "gtagsetup.html",
    "name": "gtagsetup",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "gtm.html",
    "name": "gtm",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "gtmwithcookie.html",
    "name": "gtmwithcookie",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "gtmwithoutsmartcode.html",
    "name": "gtmwithoutsmartcode",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "heap.html",
    "name": "heap",
    "environment": "vwo",
    "category": "product_analytics"
  },
  {
    "url": "heapdev.html",
    "name": "heapdev",
    "environment": "vwo",
    "category": "product_analytics"
  },
  {
    "url": "hotjar.html",
    "name": "hotjar",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "hubspot.html",
    "name": "hubspot",
    "environment": "vwo",
    "category": "marketing_automation"
  },
  {
    "url": "hubspottest.html",
    "name": "hubspottest",
    "environment": "vwo",
    "category": "marketing_automation"
  },
  {
    "url": "kissmetrics.html",
    "name": "kissmetrics",
    "environment": "vwo",
    "category": "product_analytics"
  },
  {
    "url": "klaviyo.html",
    "name": "klaviyo",
    "environment": "vwo",
    "category": "marketing_automation"
  },
  {
    "url": "klaviyoautomation.html",
    "name": "klaviyoautomation",
    "environment": "vwo",
    "category": "marketing_automation"
  },
  {
    "url": "lytics.html",
    "name": "lytics",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "marketo.html",
    "name": "marketo",
    "environment": "vwo",
    "category": "marketing_automation"
  },
  {
    "url": "matomo.html",
    "name": "matomo",
    "environment": "vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "matomocloudfree.html",
    "name": "matomocloudfree",
    "environment": "vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "matomovwo.html",
    "name": "matomovwo",
    "environment": "vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "mixpanel.html",
    "name": "mixpanel",
    "environment": "vwo",
    "category": "product_analytics"
  },
  {
    "url": "mixpanelintegrations.html",
    "name": "mixpanelintegrations",
    "environment": "vwo",
    "category": "product_analytics"
  },
  {
    "url": "moengage.html",
    "name": "moengage",
    "environment": "vwo",
    "category": "marketing_automation"
  },
  {
    "url": "mouseflow.html",
    "name": "mouseflow",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "mparticle.html",
    "name": "mparticle",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "mparticlewithoutvwo.html",
    "name": "mparticlewithoutvwo",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "pendoanalytics.html",
    "name": "pendoanalytics",
    "environment": "vwo",
    "category": "product_analytics"
  },
  {
    "url": "piano.html",
    "name": "piano",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "piwik.html",
    "name": "piwik",
    "environment": "vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "quantummetric.html",
    "name": "quantummetric",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "quantummetricinterceptor.html",
    "name": "quantummetricinterceptor",
    "environment": "vwo",
    "category": "session_replay"
  },
  {
    "url": "quin.html",
    "name": "quin",
    "environment": "vwo",
    "category": "utility"
  },
  {
    "url": "rudderstack.html",
    "name": "rudderstack",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "rudderstackwithoutvwo.html",
    "name": "rudderstackwithoutvwo",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "segmentpush.html",
    "name": "segmentpush",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "segmentpush2.html",
    "name": "segmentpush2",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "segmentvwotesting.html",
    "name": "segmentvwotesting",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "sfmc.html",
    "name": "sfmc",
    "environment": "vwo",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3vwo/6sense.html",
    "name": "smartcode3vwo / 6sense",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/6senserandom.html",
    "name": "smartcode3vwo / 6senserandom",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/abtasty.html",
    "name": "smartcode3vwo / abtasty",
    "environment": "smartcode3vwo",
    "category": "utility"
  },
  {
    "url": "smartcode3vwo/adobe.html",
    "name": "smartcode3vwo / adobe",
    "environment": "smartcode3vwo",
    "category": "adobe"
  },
  {
    "url": "smartcode3vwo/adobe-adc.html",
    "name": "smartcode3vwo / adobe-adc",
    "environment": "smartcode3vwo",
    "category": "adobe"
  },
  {
    "url": "smartcode3vwo/adobe-aep.html",
    "name": "smartcode3vwo / adobe-aep",
    "environment": "smartcode3vwo",
    "category": "adobe"
  },
  {
    "url": "smartcode3vwo/air360.html",
    "name": "smartcode3vwo / air360",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/albacross.html",
    "name": "smartcode3vwo / albacross",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/albacross1.html",
    "name": "smartcode3vwo / albacross1",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/albacrossrandom.html",
    "name": "smartcode3vwo / albacrossrandom",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/amplitude.html",
    "name": "smartcode3vwo / amplitude",
    "environment": "smartcode3vwo",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3vwo/bodytag.html",
    "name": "smartcode3vwo / bodytag",
    "environment": "smartcode3vwo",
    "category": "test_edge"
  },
  {
    "url": "smartcode3vwo/both.html",
    "name": "smartcode3vwo / both",
    "environment": "smartcode3vwo",
    "category": "test_edge"
  },
  {
    "url": "smartcode3vwo/braze.html",
    "name": "smartcode3vwo / braze",
    "environment": "smartcode3vwo",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3vwo/carrotlayersetup.html",
    "name": "smartcode3vwo / carrotlayersetup",
    "environment": "smartcode3vwo",
    "category": "other"
  },
  {
    "url": "smartcode3vwo/clarity.html",
    "name": "smartcode3vwo / clarity",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/clearbit.html",
    "name": "smartcode3vwo / clearbit",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/clearbit1.html",
    "name": "smartcode3vwo / clearbit1",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/clearbitrandom.html",
    "name": "smartcode3vwo / clearbitrandom",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/clearbitstatic.html",
    "name": "smartcode3vwo / clearbitstatic",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/clevertap.html",
    "name": "smartcode3vwo / clevertap",
    "environment": "smartcode3vwo",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3vwo/commandersact.html",
    "name": "smartcode3vwo / commandersact",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/contact.html",
    "name": "smartcode3vwo / contact",
    "environment": "smartcode3vwo",
    "category": "utility"
  },
  {
    "url": "smartcode3vwo/contentsquare.html",
    "name": "smartcode3vwo / contentsquare",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/datalayersetup.html",
    "name": "smartcode3vwo / datalayersetup",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/datalayertesting.html",
    "name": "smartcode3vwo / datalayertesting",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/demandbase.html",
    "name": "smartcode3vwo / demandbase",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/demandbaserandom.html",
    "name": "smartcode3vwo / demandbaserandom",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/eulerian.html",
    "name": "smartcode3vwo / eulerian",
    "environment": "smartcode3vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3vwo/eulerianold.html",
    "name": "smartcode3vwo / eulerianold",
    "environment": "smartcode3vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3vwo/eventbasedgtm.html",
    "name": "smartcode3vwo / eventbasedgtm",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/eventjourney.html",
    "name": "smartcode3vwo / eventjourney",
    "environment": "smartcode3vwo",
    "category": "test_edge"
  },
  {
    "url": "smartcode3vwo/factorsai.html",
    "name": "smartcode3vwo / factorsai",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/fullstory.html",
    "name": "smartcode3vwo / fullstory",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/fullstorycargo.html",
    "name": "smartcode3vwo / fullstorycargo",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/fullstorysandbox.html",
    "name": "smartcode3vwo / fullstorysandbox",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/ga4viagtm.html",
    "name": "smartcode3vwo / ga4viagtm",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/glassbox.html",
    "name": "smartcode3vwo / glassbox",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/gtagecom.html",
    "name": "smartcode3vwo / gtagecom",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/gtagsetup.html",
    "name": "smartcode3vwo / gtagsetup",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/gtm.html",
    "name": "smartcode3vwo / gtm",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/gtmwithcookie.html",
    "name": "smartcode3vwo / gtmwithcookie",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/gtmwithoutsmartcode.html",
    "name": "smartcode3vwo / gtmwithoutsmartcode",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/heap.html",
    "name": "smartcode3vwo / heap",
    "environment": "smartcode3vwo",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3vwo/heapdev.html",
    "name": "smartcode3vwo / heapdev",
    "environment": "smartcode3vwo",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3vwo/hotjar.html",
    "name": "smartcode3vwo / hotjar",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/hubspot.html",
    "name": "smartcode3vwo / hubspot",
    "environment": "smartcode3vwo",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3vwo/hubspottest.html",
    "name": "smartcode3vwo / hubspottest",
    "environment": "smartcode3vwo",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3vwo/kissmetrics.html",
    "name": "smartcode3vwo / kissmetrics",
    "environment": "smartcode3vwo",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3vwo/klaviyo.html",
    "name": "smartcode3vwo / klaviyo",
    "environment": "smartcode3vwo",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3vwo/klaviyoautomation.html",
    "name": "smartcode3vwo / klaviyoautomation",
    "environment": "smartcode3vwo",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3vwo/lytics.html",
    "name": "smartcode3vwo / lytics",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/marketo.html",
    "name": "smartcode3vwo / marketo",
    "environment": "smartcode3vwo",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3vwo/matomo.html",
    "name": "smartcode3vwo / matomo",
    "environment": "smartcode3vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3vwo/matomocloudfree.html",
    "name": "smartcode3vwo / matomocloudfree",
    "environment": "smartcode3vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3vwo/matomovwo.html",
    "name": "smartcode3vwo / matomovwo",
    "environment": "smartcode3vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3vwo/mixpanel.html",
    "name": "smartcode3vwo / mixpanel",
    "environment": "smartcode3vwo",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3vwo/mixpanelintegrations.html",
    "name": "smartcode3vwo / mixpanelintegrations",
    "environment": "smartcode3vwo",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3vwo/moengage.html",
    "name": "smartcode3vwo / moengage",
    "environment": "smartcode3vwo",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3vwo/mouseflow.html",
    "name": "smartcode3vwo / mouseflow",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/mparticle.html",
    "name": "smartcode3vwo / mparticle",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/mparticlewithoutvwo.html",
    "name": "smartcode3vwo / mparticlewithoutvwo",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/pendoanalytics.html",
    "name": "smartcode3vwo / pendoanalytics",
    "environment": "smartcode3vwo",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3vwo/piano.html",
    "name": "smartcode3vwo / piano",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/piwik.html",
    "name": "smartcode3vwo / piwik",
    "environment": "smartcode3vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3vwo/quantummetric.html",
    "name": "smartcode3vwo / quantummetric",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/quantummetricinterceptor.html",
    "name": "smartcode3vwo / quantummetricinterceptor",
    "environment": "smartcode3vwo",
    "category": "session_replay"
  },
  {
    "url": "smartcode3vwo/quin.html",
    "name": "smartcode3vwo / quin",
    "environment": "smartcode3vwo",
    "category": "utility"
  },
  {
    "url": "smartcode3vwo/rudderstack.html",
    "name": "smartcode3vwo / rudderstack",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/rudderstackwithoutvwo.html",
    "name": "smartcode3vwo / rudderstackwithoutvwo",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/segmentpush.html",
    "name": "smartcode3vwo / segmentpush",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/segmentpush2.html",
    "name": "smartcode3vwo / segmentpush2",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/segmentvwotesting.html",
    "name": "smartcode3vwo / segmentvwotesting",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/sfmc.html",
    "name": "smartcode3vwo / sfmc",
    "environment": "smartcode3vwo",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3vwo/snowplowv2.html",
    "name": "smartcode3vwo / snowplowv2",
    "environment": "smartcode3vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3vwo/snowplowv3.html",
    "name": "smartcode3vwo / snowplowv3",
    "environment": "smartcode3vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3vwo/tealium.html",
    "name": "smartcode3vwo / tealium",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/tealiumtag.html",
    "name": "smartcode3vwo / tealiumtag",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/tealiumwithoutvwo.html",
    "name": "smartcode3vwo / tealiumwithoutvwo",
    "environment": "smartcode3vwo",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3vwo/timezonecalc.html",
    "name": "smartcode3vwo / timezonecalc",
    "environment": "smartcode3vwo",
    "category": "test_edge"
  },
  {
    "url": "smartcode3vwo/vwosupporthubspot.html",
    "name": "smartcode3vwo / vwosupporthubspot",
    "environment": "smartcode3vwo",
    "category": "utility"
  },
  {
    "url": "smartcode3vwo/woopra.html",
    "name": "smartcode3vwo / woopra",
    "environment": "smartcode3vwo",
    "category": "other"
  },
  {
    "url": "smartcode3vwo/zeotap.html",
    "name": "smartcode3vwo / zeotap",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/zoominfo.html",
    "name": "smartcode3vwo / zoominfo",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/zoominfo1.html",
    "name": "smartcode3vwo / zoominfo1",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3vwo/zoominforandom.html",
    "name": "smartcode3vwo / zoominforandom",
    "environment": "smartcode3vwo",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/6sense.html",
    "name": "smartcode3wingify / 6sense",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/6senserandom.html",
    "name": "smartcode3wingify / 6senserandom",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/abtasty.html",
    "name": "smartcode3wingify / abtasty",
    "environment": "smartcode3wingify",
    "category": "utility"
  },
  {
    "url": "smartcode3wingify/adobe.html",
    "name": "smartcode3wingify / adobe",
    "environment": "smartcode3wingify",
    "category": "adobe"
  },
  {
    "url": "smartcode3wingify/adobe-adc.html",
    "name": "smartcode3wingify / adobe-adc",
    "environment": "smartcode3wingify",
    "category": "adobe"
  },
  {
    "url": "smartcode3wingify/adobe-aep.html",
    "name": "smartcode3wingify / adobe-aep",
    "environment": "smartcode3wingify",
    "category": "adobe"
  },
  {
    "url": "smartcode3wingify/air360.html",
    "name": "smartcode3wingify / air360",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/albacross.html",
    "name": "smartcode3wingify / albacross",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/albacross1.html",
    "name": "smartcode3wingify / albacross1",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/albacrossrandom.html",
    "name": "smartcode3wingify / albacrossrandom",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/amplitude.html",
    "name": "smartcode3wingify / amplitude",
    "environment": "smartcode3wingify",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3wingify/bodytag.html",
    "name": "smartcode3wingify / bodytag",
    "environment": "smartcode3wingify",
    "category": "test_edge"
  },
  {
    "url": "smartcode3wingify/both.html",
    "name": "smartcode3wingify / both",
    "environment": "smartcode3wingify",
    "category": "test_edge"
  },
  {
    "url": "smartcode3wingify/braze.html",
    "name": "smartcode3wingify / braze",
    "environment": "smartcode3wingify",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3wingify/carrotlayersetup.html",
    "name": "smartcode3wingify / carrotlayersetup",
    "environment": "smartcode3wingify",
    "category": "other"
  },
  {
    "url": "smartcode3wingify/clarity.html",
    "name": "smartcode3wingify / clarity",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/clearbit.html",
    "name": "smartcode3wingify / clearbit",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/clearbit1.html",
    "name": "smartcode3wingify / clearbit1",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/clearbitrandom.html",
    "name": "smartcode3wingify / clearbitrandom",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/clearbitstatic.html",
    "name": "smartcode3wingify / clearbitstatic",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/clevertap.html",
    "name": "smartcode3wingify / clevertap",
    "environment": "smartcode3wingify",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3wingify/commandersact.html",
    "name": "smartcode3wingify / commandersact",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/contact.html",
    "name": "smartcode3wingify / contact",
    "environment": "smartcode3wingify",
    "category": "utility"
  },
  {
    "url": "smartcode3wingify/contentsquare.html",
    "name": "smartcode3wingify / contentsquare",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/datalayersetup.html",
    "name": "smartcode3wingify / datalayersetup",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/datalayertesting.html",
    "name": "smartcode3wingify / datalayertesting",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/demandbase.html",
    "name": "smartcode3wingify / demandbase",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/demandbaserandom.html",
    "name": "smartcode3wingify / demandbaserandom",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/eulerian.html",
    "name": "smartcode3wingify / eulerian",
    "environment": "smartcode3wingify",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3wingify/eulerianold.html",
    "name": "smartcode3wingify / eulerianold",
    "environment": "smartcode3wingify",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3wingify/eventbasedgtm.html",
    "name": "smartcode3wingify / eventbasedgtm",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/eventjourney.html",
    "name": "smartcode3wingify / eventjourney",
    "environment": "smartcode3wingify",
    "category": "test_edge"
  },
  {
    "url": "smartcode3wingify/factorsai.html",
    "name": "smartcode3wingify / factorsai",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/fullstory.html",
    "name": "smartcode3wingify / fullstory",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/fullstorycargo.html",
    "name": "smartcode3wingify / fullstorycargo",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/fullstorysandbox.html",
    "name": "smartcode3wingify / fullstorysandbox",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/ga4viagtm.html",
    "name": "smartcode3wingify / ga4viagtm",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/glassbox.html",
    "name": "smartcode3wingify / glassbox",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/gtagecom.html",
    "name": "smartcode3wingify / gtagecom",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/gtagsetup.html",
    "name": "smartcode3wingify / gtagsetup",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/gtm.html",
    "name": "smartcode3wingify / gtm",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/gtmwithcookie.html",
    "name": "smartcode3wingify / gtmwithcookie",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/gtmwithoutsmartcode.html",
    "name": "smartcode3wingify / gtmwithoutsmartcode",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/heap.html",
    "name": "smartcode3wingify / heap",
    "environment": "smartcode3wingify",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3wingify/heapdev.html",
    "name": "smartcode3wingify / heapdev",
    "environment": "smartcode3wingify",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3wingify/hotjar.html",
    "name": "smartcode3wingify / hotjar",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/hubspot.html",
    "name": "smartcode3wingify / hubspot",
    "environment": "smartcode3wingify",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3wingify/hubspottest.html",
    "name": "smartcode3wingify / hubspottest",
    "environment": "smartcode3wingify",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3wingify/kissmetrics.html",
    "name": "smartcode3wingify / kissmetrics",
    "environment": "smartcode3wingify",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3wingify/klaviyo.html",
    "name": "smartcode3wingify / klaviyo",
    "environment": "smartcode3wingify",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3wingify/klaviyoautomation.html",
    "name": "smartcode3wingify / klaviyoautomation",
    "environment": "smartcode3wingify",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3wingify/lytics.html",
    "name": "smartcode3wingify / lytics",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/marketo.html",
    "name": "smartcode3wingify / marketo",
    "environment": "smartcode3wingify",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3wingify/matomo.html",
    "name": "smartcode3wingify / matomo",
    "environment": "smartcode3wingify",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3wingify/matomocloudfree.html",
    "name": "smartcode3wingify / matomocloudfree",
    "environment": "smartcode3wingify",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3wingify/matomovwo.html",
    "name": "smartcode3wingify / matomovwo",
    "environment": "smartcode3wingify",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3wingify/mixpanel.html",
    "name": "smartcode3wingify / mixpanel",
    "environment": "smartcode3wingify",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3wingify/mixpanelintegrations.html",
    "name": "smartcode3wingify / mixpanelintegrations",
    "environment": "smartcode3wingify",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3wingify/moengage.html",
    "name": "smartcode3wingify / moengage",
    "environment": "smartcode3wingify",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3wingify/mouseflow.html",
    "name": "smartcode3wingify / mouseflow",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/mparticle.html",
    "name": "smartcode3wingify / mparticle",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/mparticlewithoutvwo.html",
    "name": "smartcode3wingify / mparticlewithoutvwo",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/pendoanalytics.html",
    "name": "smartcode3wingify / pendoanalytics",
    "environment": "smartcode3wingify",
    "category": "product_analytics"
  },
  {
    "url": "smartcode3wingify/piano.html",
    "name": "smartcode3wingify / piano",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/piwik.html",
    "name": "smartcode3wingify / piwik",
    "environment": "smartcode3wingify",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3wingify/quantummetric.html",
    "name": "smartcode3wingify / quantummetric",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/quantummetricinterceptor.html",
    "name": "smartcode3wingify / quantummetricinterceptor",
    "environment": "smartcode3wingify",
    "category": "session_replay"
  },
  {
    "url": "smartcode3wingify/quin.html",
    "name": "smartcode3wingify / quin",
    "environment": "smartcode3wingify",
    "category": "utility"
  },
  {
    "url": "smartcode3wingify/rudderstack.html",
    "name": "smartcode3wingify / rudderstack",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/rudderstackwithoutvwo.html",
    "name": "smartcode3wingify / rudderstackwithoutvwo",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/segmentpush.html",
    "name": "smartcode3wingify / segmentpush",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/segmentpush2.html",
    "name": "smartcode3wingify / segmentpush2",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/segmentvwotesting.html",
    "name": "smartcode3wingify / segmentvwotesting",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/sfmc.html",
    "name": "smartcode3wingify / sfmc",
    "environment": "smartcode3wingify",
    "category": "marketing_automation"
  },
  {
    "url": "smartcode3wingify/snowplowv2.html",
    "name": "smartcode3wingify / snowplowv2",
    "environment": "smartcode3wingify",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3wingify/snowplowv3.html",
    "name": "smartcode3wingify / snowplowv3",
    "environment": "smartcode3wingify",
    "category": "matomo_privacy"
  },
  {
    "url": "smartcode3wingify/tealium.html",
    "name": "smartcode3wingify / tealium",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/tealiumtag.html",
    "name": "smartcode3wingify / tealiumtag",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/tealiumwithoutvwo.html",
    "name": "smartcode3wingify / tealiumwithoutvwo",
    "environment": "smartcode3wingify",
    "category": "tag_managers"
  },
  {
    "url": "smartcode3wingify/timezonecalc.html",
    "name": "smartcode3wingify / timezonecalc",
    "environment": "smartcode3wingify",
    "category": "test_edge"
  },
  {
    "url": "smartcode3wingify/vwosupporthubspot.html",
    "name": "smartcode3wingify / vwosupporthubspot",
    "environment": "smartcode3wingify",
    "category": "utility"
  },
  {
    "url": "smartcode3wingify/woopra.html",
    "name": "smartcode3wingify / woopra",
    "environment": "smartcode3wingify",
    "category": "other"
  },
  {
    "url": "smartcode3wingify/zeotap.html",
    "name": "smartcode3wingify / zeotap",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/zoominfo.html",
    "name": "smartcode3wingify / zoominfo",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/zoominfo1.html",
    "name": "smartcode3wingify / zoominfo1",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "smartcode3wingify/zoominforandom.html",
    "name": "smartcode3wingify / zoominforandom",
    "environment": "smartcode3wingify",
    "category": "cdp_identity"
  },
  {
    "url": "snowplowv2.html",
    "name": "snowplowv2",
    "environment": "vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "snowplowv3.html",
    "name": "snowplowv3",
    "environment": "vwo",
    "category": "matomo_privacy"
  },
  {
    "url": "tealium.html",
    "name": "tealium",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "tealiumtag.html",
    "name": "tealiumtag",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "tealiumwithoutvwo.html",
    "name": "tealiumwithoutvwo",
    "environment": "vwo",
    "category": "tag_managers"
  },
  {
    "url": "timezonecalc.html",
    "name": "timezonecalc",
    "environment": "vwo",
    "category": "test_edge"
  },
  {
    "url": "vwosupporthubspot.html",
    "name": "vwosupporthubspot",
    "environment": "vwo",
    "category": "utility"
  },
  {
    "url": "woopra.html",
    "name": "woopra",
    "environment": "vwo",
    "category": "other"
  },
  {
    "url": "zeotap.html",
    "name": "zeotap",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "zoominfo.html",
    "name": "zoominfo",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "zoominfo1.html",
    "name": "zoominfo1",
    "environment": "vwo",
    "category": "cdp_identity"
  },
  {
    "url": "zoominforandom.html",
    "name": "zoominforandom",
    "environment": "vwo",
    "category": "cdp_identity"
  }
]
};
