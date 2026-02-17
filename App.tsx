import { BarcodeScanningResult, CameraView, useCameraPermissions } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native';
import { useEffect, useState } from 'react';

/* libraries:
 * npx expo install expo-camera
 */

export default function App() {
  // state variables 
  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState(false)
  const [scannedData, setScannedData] = useState<string | null>(null)
  
  useEffect(() => {
    try {
      requestPermission()
    } catch {
      console.log('error')
    }
  }, [])
  

  const scanBarcode = ({ data }: BarcodeScanningResult) => {
    setScanned(true)
    setScannedData(data)
  }

  if (!permission?.granted) {
    return (
      <View style={styles.container}>
        <Text>Permission not granted</Text>
      </View>
    )
  }
  
  return (
    <View style={styles.container}>
      <CameraView 
        style={styles.camera}
        facing='back'
        onBarcodeScanned={scanned ? undefined :  scanBarcode}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13','ean8'], // Restrict types for better performance
        }}
      />
      <View style={styles.buttonContainer}>
        <View style={styles.resultContainer}>
          <Text style={[styles.text, {fontWeight: 'bold'}]}>Barcode: </Text>
          <Text style={styles.text}>{scannedData ? scannedData: 'no data' }</Text>
        </View>
        <Button title='Scan again' onPress={()=>setScanned(false)}/> 
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  camera: {
    flex: 1
  },
  buttonContainer: {
    alignItems: 'center',
    position: 'absolute',
    bottom: 64,
    backgroundColor: 'black',
    right: 50,
    left: 50,
    height: 100
  },
  resultContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    marginVertical: 8,
    fontSize: 18,
    color: 'white',
  },
});
