import React from 'react';
import {
  SafeAreaView,
  View,
  Image,
  FlatList,
  StatusBar,
  Text,
  TouchableOpacity,
  ListRenderItemInfo,
} from 'react-native';
import { styles } from './styles';
import { TweetCard, TweetCardProps } from '../../components/TweetCard';

const MOCK_DATA: TweetCardProps[] = [
  {
    userName: 'Sam',
    userHandle: 'samsantosb',
    avatarSource: require('../../assets/avatar-react.png'),
    text: '- Saber fazer CRUD\n- Saber usar algum banco SQL\n- Saber CI/CD em clouds super abstraídas (ex vercel)\n- Testes unitarios/e2e\n- Alguma arq simples ex: MVC\n- OOP\n- Ter algum projetinho maneiro pra mostrar\n- git e github basicos\n- Basico de Mostrar mais',
    comments: 76,
    retweets: 123,
    likes: 2683,
    views: 89,
  },
  {
    userName: 'Felipe',
    userHandle: 'menegueli',
    avatarSource: require('../../assets/avatar-professor.png'),
    text: 'mais uma vitória pro mengão kkkkkkkkkk\nsegue o líder e o palmeiras que se prepare',
    comments: 4,
    retweets: 2,
    likes: 23,
    views: 47,
  },
  {
    userName: 'Elon Musk',
    userHandle: 'elonmusk',
    avatarSource: require('../../assets/avatar-elon.png'),
    text: 'You can add instant Grok access to your phone lock screen in 10 secs:\n\n1. Long press on your screen\n2. Tap customize\n3. Tap Grok',
    comments: 4271,
    retweets: 3578,
    likes: 51485,
    views: 198,
  },
  {
    userName: 'Curiosidades Brasil',
    userHandle: 'CuriosidadesBR',
    avatarSource: require('../../assets/avatar-brasil.png'),
    text: 'Fica esperta kkk',
    comments: 56,
    retweets: 12,
    likes: 789,
    views: 651,
  },
];

export function Home() {
  const [activeTab, setActiveTab] = React.useState<'ForYou' | 'Following'>('ForYou');

  function renderItem({ item }: ListRenderItemInfo<TweetCardProps>) {
    return (
      <TweetCard
        userName={item.userName}
        userHandle={item.userHandle}
        avatarSource={item.avatarSource}
        text={item.text}
        imageUri={item.imageUri}
        comments={item.comments}
        retweets={item.retweets}
        likes={item.likes}
        views={item.views}
      />
    );
  }

  function keyExtractor(item: TweetCardProps) {
    return item.userHandle + item.text;
  }

  return (
    <SafeAreaView style={styles.safeContainer}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require('../../assets/my-avatar.png')}
            style={styles.profileAvatar}
          />
        </View>

        <View style={styles.headerMiddle}>
          <Image
            source={require('../../assets/logo-x.png')}
            style={styles.headerLogo}
          />
        </View>

        <View style={styles.headerRight} />
      </View>

      <View style={styles.tabSelector}>
        <TouchableOpacity 
          style={styles.tabButton} 
          onPress={() => setActiveTab('ForYou')}
        >
          <Text style={[styles.tabText, activeTab === 'ForYou' && styles.activeTabText]}>Para você</Text>
          {activeTab === 'ForYou' && <View style={styles.activeTabIndicator} />}
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.tabButton} 
          onPress={() => setActiveTab('Following')}
        >
          <Text style={[styles.tabText, activeTab === 'Following' && styles.activeTabText]}>Seguindo</Text>
          {activeTab === 'Following' && <View style={styles.activeTabIndicator} />}
        </TouchableOpacity>
      </View>

      <FlatList
        data={MOCK_DATA}
        style={styles.list}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />

      <TouchableOpacity style={styles.fabButton}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}