import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {CompositeScreenProps, NavigatorScreenParams} from '@react-navigation/native';
import {PDFDocument} from '../stores/useAppStore';

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  PDFViewer: {document: PDFDocument; page?: number};
  Search: {documentId: string};
  Tools: undefined;
  MergePDF: undefined;
  SplitPDF: {document?: PDFDocument};
  CompressPDF: {document?: PDFDocument};
  RotatePDF: {document?: PDFDocument};
  DeletePages: {document: PDFDocument};
  ExtractPages: {document: PDFDocument};
  ImageToPDF: {images?: string[]};
  PDFToImage: {document: PDFDocument};
  Scanner: {returnTo?: keyof RootStackParamList};
  AIAssistant: {document?: PDFDocument};
  ChatWithPDF: {document: PDFDocument};
  Security: undefined;
  AppLock: undefined;
  PasswordProtect: {document: PDFDocument};
  CloudSync: undefined;
  Settings: undefined;
  FileManager: undefined;
  About: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Favorites: undefined;
  Recent: undefined;
  Tools: undefined;
  SettingsTab: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, T>;
export type MainTabScreenProps<T extends keyof MainTabParamList> = CompositeScreenProps<BottomTabScreenProps<MainTabParamList, T>, RootStackScreenProps<keyof RootStackParamList>>;

declare global { namespace ReactNavigation { interface RootParamList extends RootStackParamList {} } }