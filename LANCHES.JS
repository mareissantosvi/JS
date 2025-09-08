import React from 'react';
import { View, Text, Button, StyleSheet, SafeAreaView, ScrollView, Image } from 'react-native';

const App = () => {
  // Lista de produtos com imagens reais.
  const products = [
    {
      id: '1',
      name: 'Sanduíche de Bacon',
      price: 'R$ 25,00',
      imageUrl: 'https://placehold.co/150x150/FFD700/000?text=Sanduiche+de+Bacon',
    },
    {
      id: '2',
      name: 'Batata Frita',
      price: 'R$ 12,00',
      imageUrl: 'https://placehold.co/150x150/FFD700/000?text=Batata+Frita',
    },
    {
      id: '3',
      name: 'Refrigerante',
      price: 'R$ 8,00',
      imageUrl: 'https://placehold.co/150x150/FFD700/000?text=Refrigerante',
    },
    {
      id: '4',
      name: 'Milkshake de Morango',
      price: 'R$ 15,00',
      imageUrl: 'https://placehold.co/150x150/FFD700/000?text=Milkshake',
    },
    {
      id: '5',
      name: 'Anéis de Cebola',
      price: 'R$ 14,00',
      imageUrl: 'https://placehold.co/150x150/FFD700/000?text=Aneis+de+Cebola',
    },
    {
      id: '6',
      name: 'Sundae de Chocolate',
      price: 'R$ 10,00',
      imageUrl: 'https://placehold.co/150x150/FFD700/000?text=Sundae+de+Chocolate',
    },
  ];

  // A função para o botão "Adicionar", que mostra um alerta simples.
  const handleAddPress = (productName) => {
    alert(`${productName} adicionado ao carrinho!`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Cardápio</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {products.map((product) => (
          <View key={product.id} style={styles.productCard}>
            <Image
              style={styles.productImage}
              source={{ uri: product.imageUrl }}
              accessibilityLabel={product.name}
            />
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productPrice}>{product.price}</Text>
            <View style={styles.buttonContainer}>
              <Button
                title="Adicionar"
                onPress={() => handleAddPress(product.name)}
                color="#FF8C00"
              />
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFACD',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#FFD700',
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF4500',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  productCard: {
    width: '90%',
    backgroundColor: '#FFD700',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  productImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#FF4500',
  },
  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  buttonContainer: {
    width: '100%',
  },
});

export default App;
