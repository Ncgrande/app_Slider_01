import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableHighlight
} from 'react-native';

import Slider from '@react-native-community/slider';

import { estilos } from '../styleSheet/estilos';

const Conteudo = ({deslizaSlider1, deslizaSlider2, cor1, cor2, verifica
}) => {

  return (

    <View style={estilos.conteudo}>

      <Text style={estilos.textoDescricao}>
        O componente Slider permite que o usuário escolha um valor de um intervalo predefinido de valores, arrastando um botão ao longo de uma linha do controle deslizante
      </Text>

      <Text style={estilos.label}>
        Digite seu nome:
      </Text>

      <TextInput
        style={estilos.input}
      />

      <Text style={estilos.label}>
        Deslize o slider 1:
      </Text>

      <Slider
        style={estilos.slider}
        minimumValue={0}
        maximumValue={100}
        step={5}
        minimumTrackTintColor={cor1}
        maximumTrackTintColor="#ff0000"
        onValueChange={deslizaSlider1}
      />

      <Text style={estilos.label}>
        Deslize o slider 2:
      </Text>

      <Slider
        style={estilos.slider}
        minimumValue={0}
        maximumValue={100}
        step={10}
        minimumTrackTintColor={cor2}
        maximumTrackTintColor="#ff0000"
        onValueChange={deslizaSlider2}
      />

      <TouchableHighlight
        style={estilos.botao}
        onPress={verifica}
      >
        <Text style={estilos.textoBotao}>
          CLIQUE{"\n"}AQUI
        </Text>
      </TouchableHighlight>

    </View>
  );
};

export default Conteudo;