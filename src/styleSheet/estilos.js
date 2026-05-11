import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#7179ee',
    paddingTop: 20,
  },

  cabecalho: {
    alignItems: 'center',
    marginBottom: 10,
  },

  imagem: {
    width: 200,
    height: 80,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2e0099',
  },

  conteudo: {
    backgroundColor: '#63cccc',
    marginHorizontal: 15,
    padding: 15,
    borderRadius: 5,
    flex: 1,
  },

  textoDescricao: {
    fontSize: 16,
    textAlign: 'justify',
    marginBottom: 15,
  },

  label: {
    fontSize: 18,
    marginTop: 10,
    marginBottom: 5,
  },

  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    height: 45,
    paddingHorizontal: 10,
    marginBottom: 15,
  },

  slider: {
    width: '100%',
    height: 40,
  },

  botao: {
    backgroundColor: '#2e0099',
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 10,
  },

});