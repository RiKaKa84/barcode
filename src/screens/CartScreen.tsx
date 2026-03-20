import React from 'react';
import PhoneFrame from '../components/PhoneFrame';
import HitBox from '../components/HitBox';

export default function CartScreen({ navigation }: any) {
  return (
    <PhoneFrame source={require('../../assets/cart.jpg')}>
      {/* Top-left arrow -> Home Screen */}
      <HitBox x={17} y={56} w={60} h={52} onPress={() => navigation.navigate('HomeTab')} />
      {/* Bottom left home icon -> Home Screen */}
      <HitBox x={20} y={694} w={47} h={58} onPress={() => navigation.navigate('HomeTab')} />
      {/* Proceed to checkout -> Payment Screen */}
      <HitBox x={19} y={589} w={338} h={64} onPress={() => navigation.getParent()?.navigate('Payment')} />
      {/* Bottom right cart icon -> Cart Screen */}
      <HitBox x={309} y={694} w={52} h={58} onPress={() => navigation.navigate('CartTab')} />
    </PhoneFrame>
  );
}
