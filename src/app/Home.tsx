import { ButtonIcon } from '@/components/ButtonIcon'
import { Header } from '@/components/Header'
import { Title } from '@/components/TItle'
import type { DrawerRoutesProps } from '@/routes/DrawerRoutes'
import { View } from 'react-native'

export function Home({ navigation }: DrawerRoutesProps<'home'>) {
  return (
    <View
      style={{ flex: 1, padding: 32, paddingTop: 54, backgroundColor: '#fff' }}
    >
      <Header>
        <ButtonIcon
          name='add-circle'
          onPress={() => navigation.navigate('product', { id: '1' })}
        />
        <Title>Home</Title>

        <ButtonIcon name='menu' onPress={() => navigation.toggleDrawer()} />
      </Header>
    </View>
  )
}
