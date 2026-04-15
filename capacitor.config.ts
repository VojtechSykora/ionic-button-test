import type { CapacitorConfig } from '@capacitor/cli';
import {KeyboardResize} from "@capacitor/keyboard";

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'button-test',
  webDir: 'www',
  plugins: {
    Keyboard: {
      resize: KeyboardResize.Ionic,
      resizeOnFullScreen: false
    },
    SystemBars: {
      insetsHandling: 'disable'
    }
  }
};

export default config;
