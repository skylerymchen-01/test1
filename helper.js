(function() {
  var sheetUrl = "https://api.sheety.co/92e67bab042f2555d50f9204f28e8fd9/abruptIntro21/sheet1";

  if (!window.AbruptIntro || !window.jQuery || !window.Qualtrics) {
    return;
  }

  jQuery.ajax({
    url: sheetUrl,
    method: "GET",
    dataType: "json",
    async: false,
    cache: false,
    success: function(data) {
      var rows = data.sheet1 || [];
      var condition = Qualtrics.SurveyEngine.getEmbeddedData("condition");

      var sheetColumns = {
        gradual_emergence: "gradualEmergence",
        abrupt_emergence: "abruptEmergence",
        gradual_growth: "gradualGrowth",
        abrupt_growth: "abruptGrowth"
      };

      var column = sheetColumns[condition] || condition;
      var counts = [];

      rows.forEach(function(row) {
        var value = row[column];

        if (value !== undefined && value !== null && value !== "") {
          counts.push(Number(value));
        }
      });

      if (counts.length > 0) {
        window.AbruptIntro.getCount = function(week) {
          var fromSheet = counts[week - 1];
          return isNaN(fromSheet) ? this.getLocalCount(week) : fromSheet;
        };
      }
    }
  });
})();
