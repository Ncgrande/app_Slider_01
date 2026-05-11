import React, { useState } from 'react';
import { View, StatusBar } from 'react-native';

import { estilos } from './src/styleSheet/estilos';

import Cabecalho from './src/components/Cabecalho';
import Conteudo from './src/components/Conteudo';
import Rodape from './src/components/Rodape';

const App = () => {

  const [cor1, setCor1] = useState('#ff0000');
  const [cor2, setCor2] = useState('#ff0000');

  function deslizaSlider1() {
    const cor =
      "#" + Math.floor(Math.random() * 16777215).toString(16);

    setCor1(cor);
  }

  function deslizaSlider2() {
    const cor =
      "#" + Math.floor(Math.random() * 16777215).toString(16);

    setCor2(cor);
  }

  function verifica() {
    alert("Botão clicado!");
  }

  return (
    <View style={estilos.container}>

      <StatusBar barStyle="dark-content" />

      <Cabecalho />

      <Conteudo
        deslizaSlider1={deslizaSlider1}
        deslizaSlider2={deslizaSlider2}
        cor1={cor1}
        cor2={cor2}
        verifica={verifica}
      />

      <Rodape />

    </View>
  );
};

export default App;