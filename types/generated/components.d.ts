import type { Schema, Struct } from '@strapi/strapi';

export interface AboutRemoteSection extends Struct.ComponentSchema {
  collectionName: 'components_about_remote_sections';
  info: {
    displayName: 'remoteSection';
  };
  attributes: {
    body: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images' | 'files'>;
    stats: Schema.Attribute.Component<'about.stats', true>;
    title: Schema.Attribute.String;
  };
}

export interface AboutStats extends Struct.ComponentSchema {
  collectionName: 'components_about_stats';
  info: {
    displayName: 'stats';
  };
  attributes: {
    name: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface BlogSeo extends Struct.ComponentSchema {
  collectionName: 'components_blog_seos';
  info: {
    displayName: 'SEO';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface BlogSocials extends Struct.ComponentSchema {
  collectionName: 'components_blog_socials';
  info: {
    displayName: 'Socials';
  };
  attributes: {
    name: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface NinaDataSyncAcquisitionObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_acquisition_objects';
  info: {
    displayName: 'Acquisition Object';
  };
  attributes: {
    activeFilter: Schema.Attribute.String;
    byFilter: Schema.Attribute.JSON;
    currentFrameIndex: Schema.Attribute.Integer;
    exposureSeconds: Schema.Attribute.Integer;
    gain: Schema.Attribute.Integer;
    startedAt: Schema.Attribute.DateTime;
    temperature: Schema.Attribute.Decimal;
    timestamp: Schema.Attribute.DateTime;
    totalIntegrationSeconds: Schema.Attribute.Integer;
  };
}

export interface NinaDataSyncActivityLogItemObject
  extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_activity_log_item_objects';
  info: {
    displayName: 'Activity Log Item Object';
  };
  attributes: {
    level: Schema.Attribute.Enumeration<['info', 'warning', 'error']>;
    message: Schema.Attribute.String;
    timestamp: Schema.Attribute.DateTime;
  };
}

export interface NinaDataSyncDeviceStatusObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_device_status_objects';
  info: {
    displayName: 'Device Status Object';
  };
  attributes: {
    connected: Schema.Attribute.Boolean;
    name: Schema.Attribute.String;
  };
}

export interface NinaDataSyncEnvironmentObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_environment_objects';
  info: {
    displayName: 'Environment Object';
  };
  attributes: {
    observatory: Schema.Attribute.Component<
      'nina-data-sync.observatory-object',
      false
    >;
    weather: Schema.Attribute.Component<'nina-data-sync.weather-object', false>;
  };
}

export interface NinaDataSyncEquipmentObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_equipment_objects';
  info: {
    displayName: 'Equipment Object';
  };
  attributes: {
    camera: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
    dome: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
    filterWheel: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
    flatDevice: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
    focuser: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
    guider: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
    mount: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
    rotator: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
    safetyMonitor: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
    switch: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
    weather: Schema.Attribute.Component<
      'nina-data-sync.device-status-object',
      false
    >;
  };
}

export interface NinaDataSyncExposurePlansObject
  extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_exposure_plans_objects';
  info: {
    displayName: 'Exposure Plans Object';
  };
  attributes: {
    accepted: Schema.Attribute.Integer;
    acquired: Schema.Attribute.Integer;
    desired: Schema.Attribute.Integer;
    exposureSeconds: Schema.Attribute.Integer;
    filterName: Schema.Attribute.String;
    percentComplete: Schema.Attribute.Decimal;
    remaining: Schema.Attribute.Integer;
  };
}

export interface NinaDataSyncImageObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_image_objects';
  info: {
    displayName: 'Image Object';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files'>;
    metaData: Schema.Attribute.JSON;
  };
}

export interface NinaDataSyncMetaObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_meta_objects';
  info: {
    displayName: 'Meta Object';
  };
  attributes: {
    lastUpdated: Schema.Attribute.DateTime;
    ninaConnected: Schema.Attribute.Boolean;
    source: Schema.Attribute.String;
  };
}

export interface NinaDataSyncObservatoryObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_observatory_objects';
  info: {
    displayName: 'Observatory Object';
  };
  attributes: {
    imageAgeSeconds: Schema.Attribute.Decimal;
    observingWindow: Schema.Attribute.Boolean;
    observingWindowReason: Schema.Attribute.String;
    roof: Schema.Attribute.Component<
      'nina-data-sync.observatory-roof-object',
      false
    >;
    sky: Schema.Attribute.Component<
      'nina-data-sync.observatory-sky-object',
      false
    >;
    source: Schema.Attribute.String;
    stale: Schema.Attribute.Boolean;
    updatedAt: Schema.Attribute.DateTime;
    weatherSummary: Schema.Attribute.String;
  };
}

export interface NinaDataSyncObservatoryRoofObject
  extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_observatory_roof_objects';
  info: {
    displayName: 'Observatory Roof Object';
  };
  attributes: {
    confidence: Schema.Attribute.Decimal;
    status: Schema.Attribute.String;
  };
}

export interface NinaDataSyncObservatorySkyObject
  extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_observatory_sky_objects';
  info: {
    displayName: 'Observatory Sky Object';
  };
  attributes: {
    condition: Schema.Attribute.String;
    moonVisible: Schema.Attribute.Boolean;
    starCount: Schema.Attribute.Integer;
    starsVisible: Schema.Attribute.Boolean;
  };
}

export interface NinaDataSyncPreviewObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_preview_objects';
  info: {
    displayName: 'Preview Object';
  };
  attributes: {
    single: Schema.Attribute.Component<'nina-data-sync.single-object', false>;
    stack: Schema.Attribute.Component<'nina-data-sync.stack-object', false>;
    type: Schema.Attribute.String;
  };
}

export interface NinaDataSyncProjectObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_project_objects';
  info: {
    displayName: 'Project Object';
  };
  attributes: {
    exposurePlans: Schema.Attribute.Component<
      'nina-data-sync.exposure-plans-object',
      true
    >;
    name: Schema.Attribute.String;
    phase: Schema.Attribute.Enumeration<['acquiring', 'paused', 'idle']>;
    targetEndTime: Schema.Attribute.DateTime;
  };
}

export interface NinaDataSyncSingleObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_single_objects';
  info: {
    displayName: 'Single Object';
  };
  attributes: {
    capturedAt: Schema.Attribute.DateTime;
    exposureSeconds: Schema.Attribute.Integer;
    filename: Schema.Attribute.String;
    filter: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'nina-data-sync.stats-object', false>;
  };
}

export interface NinaDataSyncStackObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_stack_objects';
  info: {
    displayName: 'Stack Object';
  };
  attributes: {
    filter: Schema.Attribute.String;
    frameCount: Schema.Attribute.Integer;
    target: Schema.Attribute.String;
    updatedAtTime: Schema.Attribute.DateTime;
  };
}

export interface NinaDataSyncStatsObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_stats_objects';
  info: {
    displayName: 'Stats Object';
  };
  attributes: {
    hfr: Schema.Attribute.Decimal;
    hfrStDev: Schema.Attribute.Decimal;
    max: Schema.Attribute.Decimal;
    mean: Schema.Attribute.Decimal;
    median: Schema.Attribute.Decimal;
    min: Schema.Attribute.Decimal;
    stars: Schema.Attribute.Decimal;
    stdDev: Schema.Attribute.Decimal;
  };
}

export interface NinaDataSyncTargetObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_target_objects';
  info: {
    displayName: 'Target Object';
  };
  attributes: {
    altitudeDeg: Schema.Attribute.Decimal;
    dec: Schema.Attribute.String;
    name: Schema.Attribute.String;
    ra: Schema.Attribute.String;
  };
}

export interface NinaDataSyncWeatherObject extends Struct.ComponentSchema {
  collectionName: 'components_nina_data_sync_weather_objects';
  info: {
    displayName: 'Weather Object';
  };
  attributes: {
    averagePeriod: Schema.Attribute.Decimal;
    cloudCover: Schema.Attribute.Decimal;
    connected: Schema.Attribute.Boolean;
    dewPoint: Schema.Attribute.Decimal;
    humidity: Schema.Attribute.Decimal;
    name: Schema.Attribute.String;
    pressure: Schema.Attribute.Decimal;
    rainRate: Schema.Attribute.Decimal;
    skyBrightness: Schema.Attribute.Decimal;
    skyQuality: Schema.Attribute.Decimal;
    skyTemperature: Schema.Attribute.Decimal;
    starFWHM: Schema.Attribute.Decimal;
    temperature: Schema.Attribute.Decimal;
    timestamp: Schema.Attribute.DateTime;
    windDirection: Schema.Attribute.Decimal;
    windGust: Schema.Attribute.Decimal;
    windSpeed: Schema.Attribute.Decimal;
  };
}

export interface PortfolioAcquisitionDetails extends Struct.ComponentSchema {
  collectionName: 'components_portfolio_acquisition_details';
  info: {
    displayName: 'Acquisition Details';
  };
  attributes: {
    exposurePlan: Schema.Attribute.Component<
      'portfolio.filter-exposure-row',
      true
    >;
    imaging_train: Schema.Attribute.Relation<
      'oneToOne',
      'api::imaging-train.imaging-train'
    >;
    integration: Schema.Attribute.Component<
      'portfolio.integration-summary',
      false
    >;
    location: Schema.Attribute.Component<
      'portfolio.acquisition-location',
      false
    >;
    software_tools: Schema.Attribute.Relation<
      'oneToMany',
      'api::software-tool.software-tool'
    >;
  };
}

export interface PortfolioAcquisitionLocation extends Struct.ComponentSchema {
  collectionName: 'components_portfolio_acquisition_locations';
  info: {
    displayName: 'Acquisition Location';
  };
  attributes: {
    dec: Schema.Attribute.String;
    latitude: Schema.Attribute.Decimal;
    longitude: Schema.Attribute.Decimal;
    ra: Schema.Attribute.String;
    siteName: Schema.Attribute.String;
  };
}

export interface PortfolioAwardReceived extends Struct.ComponentSchema {
  collectionName: 'components_portfolio_award_receiveds';
  info: {
    description: 'One award an image won: which award, a link to where it was announced, and when.';
    displayName: 'Award Received';
    icon: 'trophy';
  };
  attributes: {
    award: Schema.Attribute.Relation<'oneToOne', 'api::award.award'>;
    awardedOn: Schema.Attribute.Date;
    note: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface PortfolioEquipmentRig extends Struct.ComponentSchema {
  collectionName: 'components_portfolio_equipment_rigs';
  info: {
    displayName: 'Equipment Rig';
  };
  attributes: {
    filterSet: Schema.Attribute.Text;
    guiding: Schema.Attribute.String;
    imagingCamera: Schema.Attribute.String;
    mount: Schema.Attribute.String;
    otherEquipment: Schema.Attribute.Text;
    telescope: Schema.Attribute.String;
  };
}

export interface PortfolioFilterExposureRow extends Struct.ComponentSchema {
  collectionName: 'components_portfolio_filter_exposure_rows';
  info: {
    displayName: 'Filter Exposure Row';
  };
  attributes: {
    binning: Schema.Attribute.String;
    exposureSeconds: Schema.Attribute.Integer;
    filterName: Schema.Attribute.String;
    frames: Schema.Attribute.Integer;
    gain: Schema.Attribute.Integer;
  };
}

export interface PortfolioIntegrationSummary extends Struct.ComponentSchema {
  collectionName: 'components_portfolio_integration_summaries';
  info: {
    displayName: 'Integration Summary';
  };
  attributes: {
    nights: Schema.Attribute.Integer;
    totalIntegrationHours: Schema.Attribute.Decimal;
  };
}

export interface SharedOpenGraph extends Struct.ComponentSchema {
  collectionName: 'components_shared_open_graphs';
  info: {
    displayName: 'openGraph';
    icon: 'project-diagram';
  };
  attributes: {
    ogDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    ogImage: Schema.Attribute.Media<'images'>;
    ogTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    ogType: Schema.Attribute.String;
    ogUrl: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
        minLength: 50;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaRobots: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    metaViewport: Schema.Attribute.String;
    openGraph: Schema.Attribute.Component<'shared.open-graph', false>;
    structuredData: Schema.Attribute.JSON;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.remote-section': AboutRemoteSection;
      'about.stats': AboutStats;
      'blog.seo': BlogSeo;
      'blog.socials': BlogSocials;
      'nina-data-sync.acquisition-object': NinaDataSyncAcquisitionObject;
      'nina-data-sync.activity-log-item-object': NinaDataSyncActivityLogItemObject;
      'nina-data-sync.device-status-object': NinaDataSyncDeviceStatusObject;
      'nina-data-sync.environment-object': NinaDataSyncEnvironmentObject;
      'nina-data-sync.equipment-object': NinaDataSyncEquipmentObject;
      'nina-data-sync.exposure-plans-object': NinaDataSyncExposurePlansObject;
      'nina-data-sync.image-object': NinaDataSyncImageObject;
      'nina-data-sync.meta-object': NinaDataSyncMetaObject;
      'nina-data-sync.observatory-object': NinaDataSyncObservatoryObject;
      'nina-data-sync.observatory-roof-object': NinaDataSyncObservatoryRoofObject;
      'nina-data-sync.observatory-sky-object': NinaDataSyncObservatorySkyObject;
      'nina-data-sync.preview-object': NinaDataSyncPreviewObject;
      'nina-data-sync.project-object': NinaDataSyncProjectObject;
      'nina-data-sync.single-object': NinaDataSyncSingleObject;
      'nina-data-sync.stack-object': NinaDataSyncStackObject;
      'nina-data-sync.stats-object': NinaDataSyncStatsObject;
      'nina-data-sync.target-object': NinaDataSyncTargetObject;
      'nina-data-sync.weather-object': NinaDataSyncWeatherObject;
      'portfolio.acquisition-details': PortfolioAcquisitionDetails;
      'portfolio.acquisition-location': PortfolioAcquisitionLocation;
      'portfolio.award-received': PortfolioAwardReceived;
      'portfolio.equipment-rig': PortfolioEquipmentRig;
      'portfolio.filter-exposure-row': PortfolioFilterExposureRow;
      'portfolio.integration-summary': PortfolioIntegrationSummary;
      'shared.open-graph': SharedOpenGraph;
      'shared.seo': SharedSeo;
    }
  }
}
