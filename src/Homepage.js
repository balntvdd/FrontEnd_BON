import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

export default function Homepage({ navigation }) {
  return (
    <View style={styles.container}>
      <Button title="View Students" onPress={() => navigation.navigate('StudentList')} />
      <View style={{height:20}} />
      <Button title="Add Student" onPress={() => navigation.navigate('AddStudent')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20 }
});
