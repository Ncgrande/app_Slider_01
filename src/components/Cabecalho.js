import React from 'react';
import { View, Text, Image } from 'react-native';

import { estilos } from '../styleSheet/estilos';
import imgLogo from '../img/logo.png';

const Cabecalho = () => {

  return (

    <View style={estilos.cabecalho}>

      <Image
        source={imgLogo}
        style={estilos.imagem}
      />

      <Text style={estilos.titulo}>
        Componente Slider
      </Text>

    </View>

  );
};

export default Cabecalho;