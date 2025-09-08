import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const page = () => {
  return (
    <View style={styles.container}>
      <Text>bookmarks</Text>
    </View>
  )
}

export default page

const styles = StyleSheet.create({
    container:{
     flex:1,
     justifyContent:'center',
     alignItems:'center'
    }

})