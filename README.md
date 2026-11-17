# Infobip Mobile Messaging Expo Plugin

[![npm](https://img.shields.io/npm/v/infobip-mobile-messaging-expo-plugin.svg)](https://www.npmjs.com/package/infobip-mobile-messaging-expo-plugin)

Expo config plugin for the [Infobip Mobile Messaging React Native SDK](https://github.com/infobip/mobile-messaging-react-native-plugin). Automates native project setup for push notifications, Notification Service Extension, Firebase, and deep linking.

For SDK usage (initialization, message handling, in-app chat, inbox, etc.), see the [React Native plugin wiki](https://github.com/infobip/mobile-messaging-react-native-plugin/wiki).

> **Expo Go is not supported.** This plugin requires a [development build](https://docs.expo.dev/develop/development-builds/introduction/) (Expo Go does not support config plugins).

## Example app

See the [example README](example/README.md) for configuration, development builds, features, tests and maintenance alongside the React Native example.

## Compatibility

| Component | Version |
|:----------|:--------|
| Expo SDK | 57+ |
| React Native | 0.86+ |
| Infobip RN Plugin | 15.3.0+ |
| iOS SDK (MobileMessaging) | 15.10.1 |
| Android SDK | 16.7.0 |
| iOS Deployment Target | 15.1+ (Expo SDK floor) |
| Android minSdkVersion | 24 (Expo SDK floor; Infobip Android SDK supports 21+) |
| Android compileSdkVersion / targetSdkVersion | 37 (required by Infobip Android SDK 16.7.0) |
| Xcode | 16+ (Xcode 27 requires the UIScene life cycle -- see below) |
| Node.js | 20.19.4+ |

> **Building with Xcode 27 / iOS 27 SDK:** apps built with the iOS 27 SDK must adopt the UIKit scene-based life cycle, otherwise they crash on launch (`UIScene life cycle is required for apps built with this SDK`). Expo SDK 57 (>= 57.0.23) supports this through `expo-build-properties`; Expo SDK 58+ adopts it in the project template. Add the following to `app.json` (the same plugin entry also sets the Android SDK levels required by the Infobip Android SDK):
>
> ```json
> [
>   "expo-build-properties",
>   {
>     "ios": { "enableSceneSupport": true },
>     "android": { "compileSdkVersion": 37, "targetSdkVersion": 37 }
>   }
> ]
> ```
>
> With `enableSceneSupport`, Expo's `ExpoAppSceneDelegate` forwards cold-start and warm URLs to React Native's `Linking`, so deep links from push notifications (`deepLinkScheme`) keep working without a custom `SceneDelegate`. The scene life cycle has been available since iOS 13, so this does not affect older iOS versions supported by your deployment target.

## Installation

```bash
npm install infobip-mobile-messaging-expo-plugin infobip-mobile-messaging-react-native-plugin
npx expo install expo-build-properties
```

All three packages are required. The Expo plugin handles native project configuration; the RN plugin provides the JavaScript API; `expo-build-properties` is used in `app.json` to enable the UIScene life cycle on iOS and set the Android SDK levels (see [Compatibility](#compatibility)). `npx expo install` picks the `expo-build-properties` version matching your Expo SDK.

## Quick Start

1. Make sure to [set up your application in the Infobip portal](https://www.infobip.com/docs/mobile-app-messaging/getting-started#create-and-enable-a-mobile-application-profile), if you haven't already.

2. Add the plugin to your `app.json` (`expo.ios.bundleIdentifier` and `expo.android.package` are required):

   ```json
   {
     "expo": {
       "ios": {
         "bundleIdentifier": "com.example.myapp"
       },
       "android": {
         "package": "com.example.myapp",
         "googleServicesFile": "./google-services.json"
       },
       "plugins": [
         [
           "expo-build-properties",
           {
             "ios": { "enableSceneSupport": true },
             "android": { "compileSdkVersion": 37, "targetSdkVersion": 37 }
           }
         ],
         [
           "infobip-mobile-messaging-expo-plugin",
           {
             "iosMode": "development",
             "deepLinkScheme": "myapp"
           }
         ]
       ]
     }
   }
   ```

   > **Important:** Use `"iosMode": "development"` for development builds and `"iosMode": "production"` for App Store, TestFlight, and ad-hoc distribution. The value must match the provisioning profile's `aps-environment` -- a mismatch causes APNs to silently drop pushes (`BadDeviceToken` on the Infobip backend).

3. Generate native projects, then build:

   ```bash
   npx expo prebuild --clean
   # then either:
   npx expo run:ios          # local Xcode build
   # or:
   eas build --platform ios  # cloud / local EAS build
   ```

4. Initialize the SDK in your app code:

   ```typescript
   import { mobileMessaging } from 'infobip-mobile-messaging-react-native-plugin';

   mobileMessaging.init({
     applicationCode: '<your-application-code>',
     ios: {
       notificationTypes: ['alert', 'badge', 'sound'],
     },
   });
   ```

5. Handle deep links from push notifications. A deep link can arrive through the `notificationTapped` event (tap on the notification itself) or the `actionTapped` event (tap on a notification action button, or the primary button of an in-app message), so subscribe to both. Note that the event payloads differ per platform: `notificationTapped` delivers `[message]` on both platforms, while `actionTapped` delivers `[[message, actionId]]` on iOS and `[message, actionId]` on Android.

   ```typescript
   import { Linking } from 'react-native';

   function getDeeplinkFromTapEvent(eventData: unknown): string | undefined {
     if (!Array.isArray(eventData)) return undefined;
     const message = Array.isArray(eventData[0]) ? eventData[0][0] : eventData[0];
     return typeof message?.deeplink === 'string' && message.deeplink.trim() ? message.deeplink : undefined;
   }

   function handleDeeplink(eventName: string, eventData: unknown) {
     const deeplink = getDeeplinkFromTapEvent(eventData);
     if (deeplink) {
       Linking.openURL(deeplink); // or navigate directly, see example/hooks/useDeeplinkNavigation.ts
     }
   }

   mobileMessaging.subscribe('notificationTapped', data => handleDeeplink('notificationTapped', data));
   mobileMessaging.subscribe('actionTapped', data => handleDeeplink('actionTapped', data));
   ```

   See [DeeplinkUtils.ts](example/utils/DeeplinkUtils.ts) and [useDeeplinkNavigation.ts](example/hooks/useDeeplinkNavigation.ts) for scheme checks, supported routes, iOS dismissal handling and cold-start links via `Linking.getInitialURL()`.

#### Full configuration reference, examples, and troubleshooting on the [wiki](https://github.com/infobip/mobile-messaging-expo-plugin/wiki).

## Further Reading

- [Configuration reference and examples](https://github.com/infobip/mobile-messaging-expo-plugin/wiki) -- all plugin props, minimal and full examples, linkage modes
- [EAS Build Setup](https://github.com/infobip/mobile-messaging-expo-plugin/wiki/EAS-Setup) -- credential management for iOS builds (managed and manual)
- [Troubleshooting](https://github.com/infobip/mobile-messaging-expo-plugin/wiki/Troubleshooting) -- common build errors and solutions
- [Trusted Domains Security](https://github.com/infobip/mobile-messaging-react-native-plugin/wiki/Trusted-Domains-Security) -- restrict which URLs from push notifications the SDK may open (`trustedDomains` in `mobileMessaging.init`)
- [React Native Plugin Wiki](https://github.com/infobip/mobile-messaging-react-native-plugin/wiki) -- SDK initialization, message handling, in-app chat, inbox, and all runtime APIs

| If you have any questions or suggestions, feel free to send an email to support@infobip.com or create an [issue](https://github.com/infobip/mobile-messaging-expo-plugin/issues). |
|---|

## License

MIT
