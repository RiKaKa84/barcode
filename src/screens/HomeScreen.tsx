import React from 'react';
import PhoneFrame from '../components/PhoneFrame';
import HitBox from '../components/HitBox';

export default function HomeScreen({ navigation }: any) {
  return (
    <PhoneFrame source={require('../../assets/home.jpg')}>
      {/* Scan New card -> Scan Screen */}
      <HitBox x={20} y={174} w={156} h={173} onPress={() => navigation.getParent()?.navigate('Scan')} />
      {/* Bottom middle highlighted icon -> Scan Screen */}
      <HitBox x={162} y={694} w={58} h={60} onPress={() => navigation.getParent()?.navigate('Scan')} />
      {/* Bottom left home icon -> Home */}
      <HitBox x={23} y={693} w={52} h={61} onPress={() => navigation.navigate('HomeTab')} />
      {/* Bottom right cart icon -> Cart */}
      <HitBox x={316} y={693} w={43} h={60} onPress={() => navigation.navigate('CartTab')} />
    </PhoneFrame>
  );
}
