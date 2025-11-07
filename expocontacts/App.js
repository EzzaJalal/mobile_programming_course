import {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import * as Contacts from 'expo-contacts';
import * as SMS from 'expo-sms';

export default function App() {
  const [contact, setContact] = useState({});

  const fetchContact = async () => {
    const {status} = await Contacts.requestPermissionsAsync();
    console.log(status);
    if(status == 'granted') {
      const {data} = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers]
      })
  console.log(data);

      if (data.length > 0) {
        setContact(data[0]);
      }
    }
  }

  const sendSMS = async () => {
    const isAvailable = await SMS.isAvailableAsync();

    if (isAvailable) {
      await SMS.sendSMSAsync([contact.phoneNumbers[0].number], "Hello" + contact.firstName) 
    }
  }


  return (
    <View style={styles.container}>
      <Text>Contact: {contact.name}</Text>
      <Button onPress={fetchContact} title="GET CONTACT"/>
      <Button onPress={sendSMS} title="SEND SMS"/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
