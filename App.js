import React, { useState } from 'react';
import { View, Platform, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Provider } from 'react-redux';
import Constants from 'expo-constants';
import Icon from 'react-native-vector-icons/FontAwesome';

// Import your Redux Store and Config
import store from './app/redux/store/TodosStore';
import config from './app/config';

// Import the Screens directly
import ActiveTodosScreen from './app/containers/ActiveTodosScreen';
import CompletedTodosScreen from './app/containers/CompletedTodosScreen';

export default function App() {
  // We replace the old complex navigator with a simple state variable
  const [activeTab, setActiveTab] = useState('active');

  return (
    <Provider store={store}>
      <View style={{flex: 1, paddingTop: Platform.OS === 'ios' ? 0 : Constants.statusBarHeight}}>
        
        {/* Main Content Area: Show screen based on selected tab */}
        <View style={{ flex: 1 }}>
          {activeTab === 'active' ? <ActiveTodosScreen /> : <CompletedTodosScreen />}
        </View>

        {/* Custom Modern Bottom Tab Bar */}
        <View style={styles.tabBar}>
          <TouchableOpacity style={styles.tab} onPress={() => setActiveTab('active')}>
            <Icon 
              name={config.icons.pencil_square} 
              size={config.navigation.tab_icon_size} 
              color={activeTab === 'active' ? config.colors.golden : 'gray'} 
            />
            <Text style={{ color: activeTab === 'active' ? config.colors.golden : 'gray', fontSize: config.navigation.label_font_size }}>
              {config.navigation.label_active}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tab} onPress={() => setActiveTab('completed')}>
            <Icon 
              name={config.icons.check_square} 
              size={config.navigation.tab_icon_size} 
              color={activeTab === 'completed' ? config.colors.golden : 'gray'} 
            />
            <Text style={{ color: activeTab === 'completed' ? config.colors.golden : 'gray', fontSize: config.navigation.label_font_size }}>
              {config.navigation.label_completed}
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </Provider>
  );
}

// Keep the exact same styling the original developer intended
const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#333333', // fallback for config.colors.dim_gray
    padding: 10,
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderColor: '#222'
  },
  tab: {
    alignItems: 'center'
  }
});