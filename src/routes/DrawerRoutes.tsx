import { Home } from '@/app/Home'
import { Product } from '@/app/Product'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import {
  createDrawerNavigator,
  type DrawerScreenProps,
} from '@react-navigation/drawer'

export type DrawerRouteList = {
  home: undefined
  product:
    | undefined
    | {
        id: string
      }
}
export type DrawerRoutesProps<T extends keyof DrawerRouteList> =
  DrawerScreenProps<DrawerRouteList, T>

const Drawer = createDrawerNavigator<DrawerRouteList>()

export function DrawerRoutes() {
  return (
    <Drawer.Navigator
      initialRouteName='home'
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#2c46b1',
        drawerInactiveTintColor: '#444444',
      }}
    >
      <Drawer.Screen
        name='home'
        component={Home}
        options={{
          drawerLabel: 'Inicio',
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name='home' size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name='product'
        component={Product}
        options={{
          drawerLabel: 'Produto',
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name='add-circle' size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  )
}
