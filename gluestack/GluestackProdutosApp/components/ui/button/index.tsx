import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { createButton } from '@gluestack-ui/core/button/creator';
const CoreButton = createButton({ Root: Pressable, Text, Group: View, Spinner: ActivityIndicator, Icon: View });
export function Button({ children, isDisabled, ...props }) {
  return <CoreButton {...props} isDisabled={isDisabled} style={[{ backgroundColor: '#4f46e5', borderRadius: 12, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', opacity: isDisabled ? 0.6 : 1 }, props.style]}>{children}</CoreButton>;
}
export function ButtonText(props) { return <CoreButton.Text {...props} style={[{ color: '#fff', fontWeight: '700', fontSize: 14 }, props.style]} />; }
