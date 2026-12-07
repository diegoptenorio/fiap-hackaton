// A partir do SDK 52 o Expo detecta monorepos sozinho; os pacotes @rumo/* são lidos como TypeScript.
const { getDefaultConfig } = require('expo/metro-config');

module.exports = getDefaultConfig(__dirname);
