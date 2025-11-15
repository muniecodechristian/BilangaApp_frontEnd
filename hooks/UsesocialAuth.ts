import { useSSO } from "@clerk/clerk-expo";
import { useState } from "react";
import { Alert } from "react-native";

export const useSocialAuth = () => {


    const [isLoading, setIsLoading] = useState(false);
    const{ startSSOFlow} = useSSO();


const handleSocialAuth = async (startegy:'oauth_google' | 'oauth_apple' | 'oauth_tiktok') => {

    setIsLoading(true);
    try {
    const{ createdSessionId,setActive} =  await startSSOFlow({ strategy: startegy });
    if (createdSessionId && setActive) {
       await setActive({ session: createdSessionId });
    }
   

   
    
    } catch (error) {
      console.log(error);
      alert ("erreur de connexion:" +  error);
      
      const provider = startegy === 'oauth_google' ? 'Google' : startegy === 'oauth_apple' ? 'Apple' : 'TikTok';
     Alert.alert(`Failed to sign in with ${provider}. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  
  };


return { isLoading,handleSocialAuth }
  };