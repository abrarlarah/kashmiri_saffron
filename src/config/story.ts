export interface HarvestStage {
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  poeticNote: string;
  imageKey: 'kashmirChinar' | 'saffronBloom' | 'heritageHarvest' | 'saffronMacro';
  imageAlt: string;
}

export const HARVEST_STAGES: HarvestStage[] = [
  {
    number: '01',
    title: 'THE LAND',
    subtitle: 'Alluvial Karewa Plateaus of Pampore',
    summary:
      'High in the Kashmir Valley, mineral-rich Karewa uplands meet crisp Himalayan breezes and autumn sunlight—creating a microclimate uniquely hospitable to saffron crocus.',
    poeticNote: 'Altitude · Mineral Soil · Autumn Light',
    imageKey: 'kashmirChinar',
    imageAlt: 'Kashmir autumn landscape framed by Chinar leaves and distant peaks',
  },
  {
    number: '02',
    title: 'THE BLOOM',
    subtitle: 'Fleeting Violet Crocus at Dawn',
    summary:
      'Each autumn, the earth opens into a sea of delicate purple Crocus sativus blossoms. The flowers appear for only a brief seasonal window, cradling three crimson stigmas within each chalice.',
    poeticNote: 'Crocus sativus · Seasonal Flowering',
    imageKey: 'saffronBloom',
    imageAlt: 'Close-up of a blooming purple Kashmiri saffron crocus flower revealing crimson stigmas',
  },
  {
    number: '03',
    title: 'THE HARVEST',
    subtitle: 'Gathered Gently by Hand',
    summary:
      'Picked early in the morning in woven Kashmiri willow baskets before the midday sun softens the petals, the crimson threads are carefully separated by hand with unhurried precision.',
    poeticNote: 'Morning Picking · Hand Separation',
    imageKey: 'heritageHarvest',
    imageAlt: 'Freshly harvested purple saffron crocus flowers in a traditional Kashmiri willow basket',
  },
  {
    number: '04',
    title: 'THE TREASURE',
    subtitle: 'Sealed in Crystal & Gold',
    summary:
      'Carefully dried to preserve their deep crimson hue and natural honeyed-floral aroma, the finest pure threads are sealed in clear glass apothecary vessels and burgundy keepsake boxes.',
    poeticNote: 'Pure Crimson Threads · Keepsake Vessels',
    imageKey: 'saffronMacro',
    imageAlt: 'Macro photograph of pure deep-crimson Kashmiri saffron threads in an antique brass bowl',
  },
];
