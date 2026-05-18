import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.manbou.excuse",
  appName: "言い訳まんぼう",
  webDir: "out",
  backgroundColor: "#FFF7EC",
  ios: {
    contentInset: "automatic",
    backgroundColor: "#FFF7EC",
  },
  android: {
    backgroundColor: "#FFF7EC",
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 800,
      backgroundColor: "#FFF7EC",
      androidSplashResourceName: "splash",
      showSpinner: false,
    },
    StatusBar: {
      style: "DEFAULT",
      backgroundColor: "#FFF7EC",
    },
  },
};

export default config;
