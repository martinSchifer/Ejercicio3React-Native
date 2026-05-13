import React from "react";
import {View, Text, StyleSheet, TouchableOpacity} from "react-native";

export default function Producto({nombre, precio, eliminarProd}) {
    return (
        <View style={styles.container}>
            <Text style={styles.nombre}>{nombre}</Text>
            <Text style={styles.precio}>$ {precio}</Text>
            <TouchableOpacity onPress={eliminarProd} style={styles.btnEliminar}>
                <Text style={styles.textoEliminar}>X</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#708a83',
    color: '#fff',
    marginBottom: 10,
    borderRadius: 20,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  btnEliminar: {
    color: '#fff',
    backgroundColor: '#f0756d',
    padding: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  nombre: {
    fontSize: 20,
    color: '#fff'
  },
  precio: {
    color: '#fff',
    backgroundColor: '#476e66',
    borderRadius: 10,
    padding: 10
  },
  textoEliminar: {
    color: '#b30000',
  },
});