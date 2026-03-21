import { Icon } from '@/components/ui/icon';
import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { Stack, Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { HomeIcon, NotebookIcon, SearchIcon } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export default function RootLayout() {
  const { colorScheme } = useColorScheme();

  return (
    <ThemeProvider value={NAV_THEME[colorScheme ?? 'light']}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      {/* <Stack /> */}
      <PortalHost />
      <Tabs>
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon: ({ color, size }) => <Icon as={HomeIcon} color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            tabBarIcon: ({ color, size }) => <Icon as={SearchIcon} color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="notebooks"
          options={{
            tabBarIcon: ({ color, size }) => <Icon as={NotebookIcon} color={color} size={size} />,
          }}
        />
      </Tabs>
    </ThemeProvider>
  );
}
