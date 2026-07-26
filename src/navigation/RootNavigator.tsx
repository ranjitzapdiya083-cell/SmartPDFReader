import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import {useTheme} from '../theme/ThemeContext';
import {RootStackParamList} from './types';
import {TabNavigator} from './TabNavigator';
import PDFViewerScreen from '../screens/PDFViewerScreen';
import SearchScreen from '../screens/SearchScreen';
import AIAssistantScreen from '../screens/AIAssistantScreen';
import ChatWithPDFScreen from '../screens/ChatWithPDFScreen';
import ScannerScreen from '../screens/ScannerScreen';
import MergePDFScreen from '../screens/MergePDFScreen';
import SplitPDFScreen from '../screens/SplitPDFScreen';
import CompressPDFScreen from '../screens/CompressPDFScreen';
import RotatePDFScreen from '../screens/RotatePDFScreen';
import DeletePagesScreen from '../screens/DeletePagesScreen';
import ExtractPagesScreen from '../screens/ExtractPagesScreen';
import ImageToPDFScreen from '../screens/ImageToPDFScreen';
import PDFToImageScreen from '../screens/PDFToImageScreen';
import SecurityScreen from '../screens/SecurityScreen';
import CloudSyncScreen from '../screens/CloudSyncScreen';
import FileManagerScreen from '../screens/FileManagerScreen';
import AboutScreen from '../screens/AboutScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const {colors, isDark} = useTheme();

  return (
    <NavigationContainer theme={{dark: isDark, colors: {primary: colors.primary, background: colors.background, card: colors.card, text: colors.text, border: colors.border, notification: colors.notification}}}>
      <Stack.Navigator screenOptions={{headerShown: false, contentStyle: {backgroundColor: colors.background}, animation: 'slide_from_right'}}>
        <Stack.Screen name="Main" component={TabNavigator} />
        <Stack.Screen name="PDFViewer" component={PDFViewerScreen} options={{animation: 'slide_from_bottom', gestureEnabled: true}} />
        <Stack.Screen name="Search" component={SearchScreen} options={{animation: 'fade'}} />
        <Stack.Screen name="AIAssistant" component={AIAssistantScreen} options={{animation: 'slide_from_bottom'}} />
        <Stack.Screen name="ChatWithPDF" component={ChatWithPDFScreen} options={{animation: 'slide_from_bottom'}} />
        <Stack.Screen name="Scanner" component={ScannerScreen} options={{animation: 'slide_from_bottom', gestureEnabled: false}} />
        <Stack.Screen name="MergePDF" component={MergePDFScreen} />
        <Stack.Screen name="SplitPDF" component={SplitPDFScreen} />
        <Stack.Screen name="CompressPDF" component={CompressPDFScreen} />
        <Stack.Screen name="RotatePDF" component={RotatePDFScreen} />
        <Stack.Screen name="DeletePages" component={DeletePagesScreen} />
        <Stack.Screen name="ExtractPages" component={ExtractPagesScreen} />
        <Stack.Screen name="ImageToPDF" component={ImageToPDFScreen} />
        <Stack.Screen name="PDFToImage" component={PDFToImageScreen} />
        <Stack.Screen name="Security" component={SecurityScreen} />
        <Stack.Screen name="CloudSync" component={CloudSyncScreen} />
        <Stack.Screen name="FileManager" component={FileManagerScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};