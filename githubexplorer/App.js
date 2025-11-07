import { StatusBar } from 'expo-status-bar';
import {PaperProvider} from "react-native-paper";
import GitExplorer from "./GitExplorer";
import {Appbar} from "react-native-paper"; 

export default function App() {
  return (
    <PaperProvider>
      <Appbar.Header>
        <Appbar.Content style={{alignItems: "center"}} title="Github Explorer" />
      </Appbar.Header>
      <GitExplorer />
      <StatusBar style="auto" />
    </PaperProvider>
 
  );
}


