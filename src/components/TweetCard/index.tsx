import React from 'react';
import { View, Text, Image, TouchableOpacity, ImageSourcePropType } from 'react-native';
import { styles } from './styles';

export type TweetCardProps = {
  userName: string;
  userHandle: string;
  avatarSource: ImageSourcePropType;
  text: string;
  imageUri?: string;
  comments: number;
  retweets: number;
  likes: number;
  views: number;
};

export function TweetCard(props: TweetCardProps) {
  return (
    <View style={styles.container}>
      <Image source={props.avatarSource} style={styles.avatar} />

      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.userName}>{props.userName}</Text>
            <Text style={styles.userHandle}>@{props.userHandle}</Text>
          </View>
          <TouchableOpacity>
            <Image
              source={require('../../assets/logo-x.png')}
              style={styles.tweetOptionsIcon}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.tweetText}>{props.text}</Text>

        {props.imageUri && (
          <Image source={{ uri: props.imageUri }} style={styles.tweetImage} />
        )}

        <View style={styles.actionsContainer}>
          <View style={styles.actionsPrimary}>
            <TouchableOpacity style={styles.actionButton}>
              <Image
                source={require('../../assets/logo-reply.png')}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>{props.comments}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Image
                source={require('../../assets/logo-reshare.png')}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>{props.retweets}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Image
                source={require('../../assets/logo-like.png')}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>{props.likes}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Image
                source={require('../../assets/logo-estatistica.png')}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>{props.views}</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.actionsSecondary}>
            <TouchableOpacity>
              <Image
                source={require('../../assets/logo-save.png')}
                style={styles.actionIcon}
              />
            </TouchableOpacity>

            <TouchableOpacity>
              <Image
                source={require('../../assets/logo-share.png')}
                style={styles.actionIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}