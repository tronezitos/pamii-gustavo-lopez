import React from 'react';
import { View } from 'react-native';
import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';
export function GluestackUIProvider({ children, style }) { return <View style={[{flex:1,width:'100%',height:'100%'},style]}><OverlayProvider><ToastProvider>{children}</ToastProvider></OverlayProvider></View>; }
