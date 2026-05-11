import { Home } from '@/app/Home'
import { Product } from '@/app/Product'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import {
  createBottomTabNavigator,
  type BottomTabScreenProps,
} from '@react-navigation/bottom-tabs'

export type BottomRouteList = {
  home: undefined
  product:
    | undefined
    | {
        id: string
      }
}
export type BottomRoutesProps<T extends keyof BottomRouteList> =
  BottomTabScreenProps<BottomRouteList, T>

const Tab = createBottomTabNavigator<BottomRouteList>()

export function BottomRoutes() {
  return (
    <Tab.Navigator
      initialRouteName='home'
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2c46b1',
        tabBarInactiveTintColor: '#444444',
        tabBarLabelPosition: 'beside-icon',
      }}
    >
      <Tab.Screen
        name='home'
        component={Home}
        options={{
          tabBarLabel: 'Inicio',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name='home' size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name='product'
        component={Product}
        options={{
          tabBarLabel: 'Produto',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name='add-circle' size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  )
}
