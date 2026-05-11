import React from 'react';
import { View, Text } from 'react-native';

import { estilos } from '../styleSheet/estilos';

const Rodape = () => {

  return (

    <View style={estilos.rodape}>

      <Text>
        Nilson Grande
      </Text>

      <Text>
        08/05/2026
      </Text>

    </View>

  );
};

export default Rodape;