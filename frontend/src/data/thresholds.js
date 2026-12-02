
const thresholds = {
  referenceEnergyKcal: 2000,

  sodium: {
    whoMaxDailyMg: 2000,
    fssaiRdaMg: 2000,
    highPercentageOfDailyLimit: 25,
  },

  sugar: {
    whoFreeSugarEnergyPercent: 10,
    whoStrictFreeSugarEnergyPercent: 5,
    whoStrictFreeSugarGrams: 25,
    fssaiAddedSugarRdaGrams: 50,

    // Internal NutriGuard screening rule, not an official limit
    projectTotalSugarScreeningPer100g: 10,
  },

  fat: {
    fssaiTotalFatRdaGrams: 67,
    fssaiSaturatedFatRdaGrams: 22,
    fssaiTransFatRdaGrams: 2,
  },
};

export default thresholds;
