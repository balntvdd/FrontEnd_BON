import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import axios from 'axios';

export default function AddStudent({ navigation }) {
  const [studentId, setStudentId] = useState('');
  const [fullName, setFullName] = useState('');
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');

  const url = 'http://127.0.0.1:8000/api/students/';

  const submit = async () => {
    if (!studentId || !fullName || !course || !year) {
      Alert.alert('Validation', 'Please fill all fields');
      return;
    }
    try {
      const payload = {
        student_id: studentId,
        full_name: fullName,
        course: course,
        year_level: parseInt(year),
      };
      await axios.post(url, payload);
      Alert.alert('Success', 'Student added');
      navigation.navigate('StudentList');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Could not add student. Check server & URL.');
    }
  };

  return (
    <View style={{flex:1, padding:20}}>
      <TextInput placeholder="Student ID" value={studentId} onChangeText={setStudentId} style={{borderWidth:1, padding:8, marginBottom:8}} />
      <TextInput placeholder="Full Name" value={fullName} onChangeText={setFullName} style={{borderWidth:1, padding:8, marginBottom:8}} />
      <TextInput placeholder="Course" value={course} onChangeText={setCourse} style={{borderWidth:1, padding:8, marginBottom:8}} />
      <TextInput placeholder="Year Level" value={year} onChangeText={setYear} keyboardType="number-pad" style={{borderWidth:1, padding:8, marginBottom:8}} />
      <Button title="Submit" onPress={submit} />
    </View>
  );
}
