import { Platform } from 'react-native';

export const isWeb = Platform.OS === 'web';
export const isNative = Platform.OS === 'ios' || Platform.OS === 'android';

// Font adaptor for web
export const getFontFamily = (fontName: string) => {
  if (isWeb) {
    // For web, use standard font names
    return fontName.replace('SF Pro Text ', '').toLowerCase();
  }
  return fontName;
};
export { Platform };
