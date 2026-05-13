import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { FlatList, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, {useState, useEffect} from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import Producto from './components/Producto';


export default function App() {

  const [productos, setProductos] = useState([]);

  const STORAGE_KEY = "@productos";

  useEffect(() => {
    const cargarProds = async () => {
      try{
        const prodsGuardados = await AsyncStorage.getItem(STORAGE_KEY);
        //console.log("Productos guardados en AsyncStorage:", prodsGuardados);
        if(prodsGuardados !== null){
          setProductos(JSON.parse(prodsGuardados));
        }
      }catch(error){
        console.log("Error al cargar los produtos", error);
      }
    };
    cargarProds();
  },[])

  useEffect(() =>{
    const guardarProds = async () => {
      try{
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(productos));
      }catch(error){
        console.log("Error al guardar los productos", error);
      }
    }
    guardarProds();
  },[productos])

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} >
        <View style={styles.container}>
          <Text style={styles.titulo}>Lista de productos!</Text>
          <TouchableOpacity 
            style={styles.btnNuevoProd}
            onPress={() => {
              const nombresRandProds = ["Tablet", "Joystick", "Play 4", "Play 5"];

              const nuevoProd = {
                id: Date.now().toString(),
                nombre: nombresRandProds[Math.floor(Math.random() * nombresRandProds.length)],
                precio: Math.floor(Math.random() * (10000000 - 100000 + 1)) + 100000,
              };
              setProductos([...productos, nuevoProd]);
            }}
          >
            <Text style={styles.textoBtnNuevoProd}>AGREGAR PRODUCTO RANDOM</Text>
          </TouchableOpacity>
          <FlatList 
            style={styles.flatList}
            data={productos} 
            keyExtractor={(item) => item.id} 
            renderItem={({item}) => (
              <Producto
                nombre={item.nombre}
                precio={item.precio}
                eliminarProd={() => setProductos(productos.filter(p => p.id !== item.id))}
              />
            )}
          />

        </View>
      </SafeAreaView> 
    </SafeAreaProvider>  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontFamily: 'Helvetica',
    fontSize: 30,
    color: '#476e66',
    fontWeight: 'bold',
    marginTop: 40,
    marginBottom: 20
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f4f4'
  },
  btnNuevoProd: {
    backgroundColor: '#476e66',
    padding: 10,
    borderRadius: 20,
    marginBottom: 20,
  },
  textoBtnNuevoProd: {
    color: '#fefefe',
    fontFamily: 'Helvetica',
    fontWeight: 'bold',
    padding: 10,
  },
  flatList: {
    width: '80%',
  }
});
