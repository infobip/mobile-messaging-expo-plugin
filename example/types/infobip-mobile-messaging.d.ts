//
//  infobip-mobile-messaging.d.ts
//  MobileMessagingExpo
//
//  Copyright (c) 2016-2026 Infobip Limited
//  Licensed under the Apache License, Version 2.0
//

import 'infobip-mobile-messaging-react-native-plugin';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

declare module 'infobip-mobile-messaging-react-native-plugin' {
  // These runtime exports are missing from the plugin's published declarations.
  export const webRTCUI: typeof WebRTCUI;
  export interface ChatViewHandle {
    showThreadsList(): void;
    setExceptionHandler(
      exceptionHandler: ((exception: MobileMessagingReactNative.ChatException) => void) | null,
      onError?: (error: Error) => void
    ): void;
  }

  export interface ChatViewProps {
    style?: StyleProp<ViewStyle>;
    sendButtonColor?: string;
  }

  export const ChatView: ForwardRefExoticComponent<ChatViewProps & RefAttributes<ChatViewHandle>>;
}
