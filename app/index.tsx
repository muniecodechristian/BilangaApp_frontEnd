import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import { useRouter } from 'expo-router';
import { useAuth } from '@clerk/clerk-expo';





const index = () => {
    const router=useRouter()
      const { isSignedIn } = useAuth();

    useEffect(() => {

  
    if (!isSignedIn) {
      return  router.replace("/(auth)");
    }
    router.replace("/(tabs)");
    return () => {
        console.log("cleanup")
    }
}, [isSignedIn])
  return (
    <View  style={{flex:1,justifyContent:"center",alignItems:"center"}}>
      <Text>index</Text>
    </View>
  )
}

export default index