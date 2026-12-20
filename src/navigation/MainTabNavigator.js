import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { COLORS, FONT_SIZES } from '../constants/theme';
import { useTeam } from '../context/TeamContext';
import CharacterListScreen from '../screens/CharacterListScreen';
import MyTeamScreen from '../screens/MyTeamScreen';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  const { team } = useTeam();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.surface,
        },
        headerTintColor: COLORS.text,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarLabelStyle: {
          fontSize: FONT_SIZES.xs,
          fontWeight: 'bold',
        },
      }}
    >
      <Tab.Screen
        name="Characters"
        component={CharacterListScreen}
        options={{
          title: 'Kahramanlar',
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 18 }}>⚔️</Text>
          ),
        }}
      />
      <Tab.Screen
        name="MyTeam"
        component={MyTeamScreen}
        options={{
          title: 'Takımım',
          tabBarBadge: team.length > 0 ? team.length : undefined,
          tabBarBadgeStyle: {
            backgroundColor: COLORS.primary,
            color: COLORS.text,
          },
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 18 }}>🛡️</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}
