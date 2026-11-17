//
//  MobileMessagingConfig.ts
//  InfobipExpoExample
//
//  Copyright (c) 2016-2026 Infobip Limited
//  Licensed under the Apache License, Version 2.0
//

import type {MobileMessagingReactNative} from 'infobip-mobile-messaging-react-native-plugin';
import MyMessageStorage from './MyMessageStorage';

/** Replace the placeholders with the values of your application profile in the Infobip portal. */
const mobileMessagingConfig: MobileMessagingReactNative.Configuration = {
  applicationCode: 'Your application code',
  webRTCUI: {
    configurationId: 'Your webrtc push configuration id',
  },
  ios: {
    notificationTypes: ['alert', 'badge', 'sound'],
  },
  android: {
    // Configure Firebase with google-services.json and googleServicesFile in app.json.
  },
  // Use either the plugin's native message storage or your own storage implementation.
  // defaultMessageStorage: true,
  messageStorage: MyMessageStorage,
  inAppChatEnabled: true,
  fullFeaturedInAppsEnabled: true,
  logging: true,
  // trustedDomains: ['example.com'],
  // userDataJwt: '',
};

export default mobileMessagingConfig;
