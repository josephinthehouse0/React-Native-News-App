import React from 'react';
import { 
  Text,
  SafeAreaView,
  FlatList,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions
} from 'react-native';
import news_data from '../../src/api/news_data.json';
import NewsCard from '../../components/NewsCard';
import ScrollViewCard from '../../components/ScrollViewCard';
function App() {

  const renderNews = ({item}) => <NewsCard news={item}/>;

  return(
    
    <SafeAreaView style = {styles.container}>
         <Text style ={styles.headerText}>News</Text> 
        <FlatList 
          ListHeaderComponent={(ScrollViewCard)}
          keyExtractor={item => item.u_id.toString()}
          data = {news_data}
          renderItem={renderNews}
          
        />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eceff1',
    borderRadius: 10,
  },
  headerText: {
    fontWeight:'bold',
    fontSize: 35,
  }

})

export default App;