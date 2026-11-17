# Expo example

This development-build app demonstrates the same SDK flows and interface as the React Native example: installation and user details, personalization and profile editing, Inbox filters/pagination/deletion, received messages, events, deep links and native/embedded chat.

## Setup and run

The example uses the published React Native plugin pinned to version 15.4.0.

From the repository root:

```bash
npm ci
```

Set your application code in [constants/MobileMessagingConfig.ts](constants/MobileMessagingConfig.ts). JWT generation in [utils/JWTUtils.ts](utils/JWTUtils.ts) is a development aid; production applications obtain tokens from their backend.

Native settings belong in [app.json](app.json): the plugin configures the notification extension, app group, deep-link scheme, Firebase and WebRTC support. Keep `deepLinkScheme` consistent with [utils/DeeplinkUtils.ts](utils/DeeplinkUtils.ts). This example accepts only its listed routes, such as `com.infobip.mobilemessaging://deeplink/InboxScreen`.

From this folder:

```bash
npm run ios
# Or: npm run android
```

Expo Go cannot load the native plugin. Rebuild the development client when changing native dependencies or plugin options. See the [Expo wiki](https://github.com/infobip/mobile-messaging-expo-plugin/wiki) for native setup and the [RN wiki](https://github.com/infobip/mobile-messaging-react-native-plugin/wiki) for runtime APIs.

The profile editor fetches the current user before merging entered fields and saving. This preserves existing fields on iOS, where a partial user object can otherwise generate null updates. A failed fetch stops the save. Empty form fields keep their current values.

## Checks

From the repository root:

```bash
npm run typecheck --workspace example
npm test --workspace example -- --runInBand
npm run build
npm run lint
git diff --check
```

The existing root CI checks the config plugin. Run the example checks explicitly. The local declaration shim covers missing chat exports until the RN package supplies them.

## Keeping the examples aligned

The matching React Native example lives in the plugin's [Example directory](https://github.com/infobip/mobile-messaging-react-native-plugin/tree/master/Example). Compare corresponding revisions when applying a fix to both repositories. Keep equivalent component, screen, hook, helper and test bodies at matching paths and preserve their formatting.

From the repository root, compare sources with an RN checkout:

```bash
RN_EXAMPLE=/path/to/mobile-messaging-react-native-plugin/Example
for entry in App.tsx components constants hooks screens utils __tests__; do
  diff -ru \
    -I '^//  InfobipExpoExample$' \
    -I '^//  MobileMessagingReactNative$' \
    -I '^//  Copyright (c) ' \
    "$RN_EXAMPLE/$entry" "example/$entry"
done
```

Expected source differences:

- `constants/MobileMessagingConfig.ts` retains Expo's Android foreground-notification default, Firebase setup comment and commented `trustedDomains` hint.
- `utils/DeeplinkUtils.ts` points to Expo's `deepLinkScheme` option.

Expo also keeps its own entry point, dependency versions, Babel/TypeScript/Jest setup, declaration shim, app configuration and generated native projects. Jest resolves one React instance across workspace dependencies and uses uuid's CommonJS entry. No RN example checkout is needed to run the app or its tests.
