import React from 'react';
import PhoneFrame from '../components/PhoneFrame';
import HitBox from '../components/HitBox';

export default function SuccessScreen({ navigation }: any) {
  return (
    <PhoneFrame source={require('../../assets/success.jpg')}>
      {/* Blue arrow -> Payment Screen */}
      <HitBox x={18} y={56} w={52} h={52} onPress={() => navigation.navigate('Payment')} />
      {/* Download Invoice -> Home Screen */}
      <HitBox x={20} y={620} w={336} h={63} onPress={() => navigation.navigate('TabsRoot', { screen: 'HomeTab' })} />
    </PhoneFrame>
  );
}
