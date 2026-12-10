(function () {
  'use strict';

  var buildMeta = document.querySelector('meta[name="choobara-build"]');
  if (!buildMeta || !/^[a-f0-9]{40}$/i.test(buildMeta.content)) return;

  var versionUrl = new URL('build-version.json', document.baseURI);
  versionUrl.searchParams.set('check', String(Date.now()));

  fetch(versionUrl.href, { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('Build check returned HTTP ' + response.status + '.');
      return response.json();
    })
    .then(function (release) {
      if (!release.version || !/^[a-f0-9]{40}$/i.test(release.version)) {
        throw new Error('Build check returned an invalid version.');
      }
      if (release.version === buildMeta.content) return;

      var currentUrl = new URL(window.location.href);
      if (currentUrl.searchParams.get('_build') === release.version) {
        console.warn('The page is still serving an older cached build.');
        return;
      }

      currentUrl.searchParams.set('_build', release.version);
      window.location.replace(currentUrl.href);
    })
    .catch(function (error) {
      console.warn('Could not check for a site update; continuing with the loaded page.', error);
    });
})();
