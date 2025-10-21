import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button, Alert } from 'react-native';
import axios from 'axios';

export default function StudentList({ navigation }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);


  const url = 'http://127.0.0.1:8000/api/students/';

  const fetchStudents = async () => {
    try {
      const res = await axios.get(url);
      setStudents(res.data);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Could not fetch students. Check backend server & URL.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsub = navigation.addListener('focus', () => {
      setLoading(true);
      fetchStudents();
    });
    return unsub;
  }, [navigation]);

  if (loading) return <ActivityIndicator style={{flex:1}} size="large" />;

  return (
    <View style={{flex:1, padding:20}}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
          <View style={{padding:10, borderBottomWidth:1, borderColor:'#ccc'}}>
            <Text style={{fontWeight:'bold'}}>{item.full_name} ({item.student_id})</Text>
            <Text>{item.course} — Year {item.year_level}</Text>
          </View>
        )}
      />
      <Button title="Refresh" onPress={fetchStudents} />
    </View>
  );
}
