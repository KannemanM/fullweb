(function () {
  (function (C, A, L) {
    const enqueue = function (api, args) {
      api.q.push(args);
    };
    const document = C.document;

    C.Cal = C.Cal || function () {
      const cal = C.Cal;
      const args = arguments;

      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        document.head.appendChild(document.createElement("script")).src = A;
        cal.loaded = true;
      }

      if (args[0] === L) {
        const api = function () {
          enqueue(api, arguments);
        };
        const namespace = args[1];
        api.q = api.q || [];

        if (typeof namespace === "string") {
          cal.ns[namespace] = cal.ns[namespace] || api;
          enqueue(cal.ns[namespace], args);
          enqueue(cal, ["initNamespace", namespace]);
        } else {
          enqueue(cal, args);
        }

        return;
      }

      enqueue(cal, args);
    };
  })(window, "https://app.cal.com/embed/embed.js", "init");

  Cal("init", "15min", { origin: "https://app.cal.com" });
  Cal.config = Cal.config || {};
  Cal.config.forwardQueryParams = true;
  Cal.ns["15min"]("inline", {
    elementOrSelector: "#my-cal-inline-15min",
    config: {
      layout: "month_view",
      useSlotsViewOnSmallScreen: "true",
      theme: "dark",
    },
    calLink: "martin-kanneman/15min",
  });
  Cal.ns["15min"]("ui", {
    theme: "dark",
    hideEventTypeDetails: true,
    layout: "month_view",
    cssVarsPerTheme: {
      dark: {
        "cal-bg": "#000000",
        "cal-bg-muted": "#000000",
        radius: "0px",
      },
    },
  });
})();
