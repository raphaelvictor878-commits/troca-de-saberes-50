import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, TextInput, ScrollView, Pressable, StyleSheet, ActivityIndicator, Alert } from 'react-native';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8080/api';

export default function App() {
  const [people, setPeople] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadPeople() {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/users`);
      if (!response.ok) throw new Error('Não foi possível carregar a comunidade.');
      setPeople(await response.json());
      setError('');
    } catch (e) {
      setError('Não foi possível conectar à API. Confira o endereço configurado.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadPeople(); }, []);

  const filtered = people.filter(person =>
    `${person.name} ${person.city} ${person.bio || ''}`.toLocaleLowerCase('pt-BR')
      .includes(query.toLocaleLowerCase('pt-BR'))
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.brand}>troca de <Text style={{fontWeight:'800'}}>saberes</Text></Text>
          <Text style={styles.kicker}>CONHECIMENTO QUE APROXIMA</Text>
        </View>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>COMUNIDADE 50+</Text>
          <Text style={styles.title}>Todo mundo tem algo para ensinar.</Text>
          <Text style={styles.description}>Encontre pessoas, compartilhe experiências e descubra novos conhecimentos.</Text>
        </View>
        <Text style={styles.sectionTitle}>Encontre pessoas</Text>
        <TextInput
          style={styles.search}
          value={query}
          onChangeText={setQuery}
          placeholder="Nome, cidade ou interesse"
          placeholderTextColor="#7d8980"
          accessibilityLabel="Buscar pessoas por nome ou cidade"
        />
        {loading && <ActivityIndicator color="#174b43" style={{margin:20}}/>}
        {!!error && <Text style={styles.error}>{error}</Text>}
        {!loading && filtered.map(person => (
          <View key={person.id} style={styles.card}>
            <View style={styles.avatar}><Text style={styles.avatarText}>{person.name.split(' ').slice(0,2).map(n => n[0]).join('')}</Text></View>
            <Text style={styles.name}>{person.name}</Text>
            <Text style={styles.meta}>{person.age} anos · {person.city}</Text>
            <Text style={styles.bio}>{person.bio || 'Pessoa da comunidade Troca de Saberes.'}</Text>
          </View>
        ))}
        {!loading && !filtered.length && !error && <Text style={styles.empty}>Nenhuma pessoa encontrada por enquanto.</Text>}
        <Pressable style={styles.refresh} onPress={loadPeople} accessibilityRole="button">
          <Text style={styles.refreshText}>Atualizar comunidade</Text>
        </Pressable>
        <Text style={styles.footer}>Troca de Saberes 50+ · Projeto acadêmico</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#fbfaf6'},
  container:{padding:22,paddingBottom:40},
  header:{paddingVertical:16,borderBottomWidth:1,borderBottomColor:'#e7e8df'},
  brand:{fontSize:24,color:'#174b43',letterSpacing:-1},
  kicker:{fontSize:10,letterSpacing:1.7,color:'#8a928a',marginTop:4},
  hero:{paddingVertical:34},
  eyebrow:{fontSize:11,letterSpacing:1.5,color:'#a27636',fontWeight:'700'},
  title:{fontSize:36,lineHeight:43,color:'#174b43',fontWeight:'800',marginTop:12},
  description:{fontSize:16,lineHeight:25,color:'#69756e',marginTop:12},
  sectionTitle:{fontSize:23,color:'#174b43',fontWeight:'700',marginBottom:13},
  search:{backgroundColor:'#fff',borderWidth:1,borderColor:'#dfe5dc',borderRadius:9,padding:15,fontSize:16,marginBottom:18,color:'#243b35'},
  card:{backgroundColor:'#fff',borderWidth:1,borderColor:'#e9e9e1',borderRadius:13,padding:20,marginBottom:13},
  avatar:{width:48,height:48,borderRadius:15,backgroundColor:'#e5eee6',alignItems:'center',justifyContent:'center'},
  avatarText:{fontSize:17,fontWeight:'700',color:'#245348'},
  name:{fontSize:19,fontWeight:'700',color:'#244a40',marginTop:13},
  meta:{fontSize:13,color:'#8b948d',marginTop:4},
  bio:{fontSize:14,lineHeight:21,color:'#69756e',marginTop:10},
  error:{color:'#9a4b35',lineHeight:22,marginVertical:12},
  empty:{color:'#69756e',paddingVertical:20},
  refresh:{backgroundColor:'#174b43',borderRadius:8,padding:16,alignItems:'center',marginTop:10},
  refreshText:{color:'#fff',fontSize:16,fontWeight:'700'},
  footer:{textAlign:'center',color:'#8a928a',fontSize:12,marginTop:30}
});
