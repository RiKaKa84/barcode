import React from 'react';
import PhoneFrame from '../components/PhoneFrame';
import HitBox from '../components/HitBox';

export default function ScanScreen({ navigation }: any) {
  return (
    <PhoneFrame source={require('../../assets/scan.jpg')}>
      {/* Blue back arrow -> Home Screen */}
      <HitBox x={18} y={56} w={52} h={52} onPress={() => navigation.navigate('TabsRoot', { screen: 'HomeTab' })} />
      {/* Plus button on product card -> Cart Screen */}
      <HitBox x={299} y={678} w={50} h={52} onPress={() => navigation.navigate('TabsRoot', { screen: 'CartTab' })} />
    </PhoneFrame>
  );
}
