// eslint-disable-next-line no-use-before-define
var H5PUpgrades = H5PUpgrades || {};

H5PUpgrades['H5P.SummaryKeywords'] = (() => {
  return {
    0: {
      /**
       * Asynchronous content upgrade hook.
       *
       * Removes the obsolete numberOfKeywords and allowExceedOfKeywords parameters from the behaviour group.
       *
       * @param {object} parameters Content parameters.
       * @param {function} finished Callback when finished.
       * @param {object} extras Extra parameters such as metadata, etc.
       */
      5: (parameters, finished, extras) => {
        if (parameters?.behaviour) {
          delete parameters.behaviour.numberOfKeywords;
          delete parameters.behaviour.allowExceedOfKeywords;
        }

        finished(null, parameters, extras);
      }
    }
  };
})();
