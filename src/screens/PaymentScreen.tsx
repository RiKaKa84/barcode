import React from 'react';
import PhoneFrame from '../components/PhoneFrame';
import HitBox from '../components/HitBox';

export default function PaymentScreen({ navigation }: any) {
  return (
    <PhoneFrame source={require('../../assets/payment.jpg')}>
      {/* Green back arrow -> Home Screen */}
      <HitBox x={18} y={56} w={52} h={52} onPress={() => navigation.navigate('TabsRoot', { screen: 'HomeTab' })} />
      {/* Pay for the order -> Success Screen */}
      <HitBox x={20} y={698} w={336} h={64} onPress={() => navigation.navigate('Success')} />
    </PhoneFrame>
  );
}
