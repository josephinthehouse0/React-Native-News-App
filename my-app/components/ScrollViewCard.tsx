import React from "react";
import {
    ScrollView,
    Image,
} from "react-native";
import new_banner_data from '../src/api/news_banner_data.json';
import styles from './ScrollViewCard.style';


const ScrollViewCard = () => {
    return( 
          <ScrollView horizontal >
          {new_banner_data.map(bannerNews => (
            <Image 
            key={bannerNews.id}
            style= {styles.banner_image} 
            source = {{uri: bannerNews.imageUrl}}/>))
          }
        </ScrollView>
    );
};

export default ScrollViewCard;

