import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native'
import React from 'react'
import { useClerk } from '@clerk/clerk-expo'
import { Ionicons } from '@expo/vector-icons'

 export const signoutButton = () => {

    const {signOut } = useClerk()

    const handleLogout = () => {
        Alert.alert(
          "Deconnexion",
          "Voulez-vous vraiment vous deconnecter ?",
          [
            {
              text: "Annuler",
              style: "cancel",
            },
            {
              text: "Deconnexion",
              onPress: () => {
                signOut();
              },
            },
          ],
          {
            cancelable: true,
          }
          
        )
    }
  return (
    <View>
 <TouchableOpacity
            onPress={() =>handleLogout ()}
           style={styles.iconRound}>
            <Text style={{ fontSize: 18 }}> <Ionicons name="power-sharp" size={24} color="green" /></Text>
          </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    iconRound: {
        width: 50,
        height: 50,
        borderRadius: 50,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
      },
})

export default signoutButton

