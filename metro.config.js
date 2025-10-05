const { withNativeWind } = require('nativewind/metro');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
    assetExts: getDefaultConfig(__dirname).resolver.assetExts.filter(
      ext => ext !== 'css',
    ),
    sourceExts: [...getDefaultConfig(__dirname).resolver.sourceExts, 'css'],
  },
};

module.exports = withNativeWind(
  mergeConfig(getDefaultConfig(__dirname), config),
  { input: './global.css', inlineRem: 16 },
);
