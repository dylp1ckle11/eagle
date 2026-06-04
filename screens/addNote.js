import { StyleSheet, Text, View, TextInput, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { AntDesign, MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddNoteScreen() {

  const [note, setNote] = useState('');
  const [noteList, setNoteList] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    fetchNoteList();
  }, []);

  const fetchNoteList = async () => {
    try {
      const storedNotes = await AsyncStorage.getItem('AddNote');
      if (storedNotes) {
        setNoteList(JSON.parse(storedNotes));
      }
    } catch (error) {
      console.error('Failed to load notes:', error);
    }
  };

  const saveTodoList = async (updatedList) => {
    try {
      await AsyncStorage.setItem('AddNote', JSON.stringify(updatedList));
      
    } catch (error) {
      console.error('Failed to save to-do list:', error);
    }
  };

  const addTodo = () => {
    if (note.trim() === '') { 
      Alert.alert('Error', 'To-do item cannot be empty');
      return;
    }

    if (editingItem) {
      updateItem(editingItem.id,note)
      return; 
    }

    const updatedList = [
      ...noteList,
      { id: Date.now().toString(), text: note, completed: false }
    ];

    setNoteList(updatedList);
    saveTodoList(updatedList);
    setNote('');
  };

  const toggleCompletion = (id) => {
    const updatedList=noteList.map(item=>item.id===id?{...item, completed:!item.completed}:item);
    setNoteList(updatedList);
    saveTodoList(updatedList);
  };
  const deleteitem=(id)=>{
    const updatedList=noteList.filter(item=>item.id !==id);
    setNoteList(updatedList);
    saveTodoList(updatedList);
  }
const updateItem=(id,newText)=>{
  const updateList=noteList.map(item=>item.id===id?{...item,text:newText}:item);
  setNoteList(updateList);
  saveTodoList(updateList);
  setNote('');
  setEditingItem(null);
}
  return (
    <View style={styles.container}>

      <FlatList 
        style={styles.list}
        data={noteList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
        <View style={[styles.cards, item.completed && styles.completedCard]}>

          <Text style={styles.note}>{item.text}</Text> 
          <View style={styles.actions}>
            <TouchableOpacity onPress={()=>toggleCompletion(item.id)}>
              <MaterialIcons name={item.completed?"check-circle":"radio-button-unchecked"} size={24} color="green"/>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>{setNote(item.text);
            setEditingItem(item)}}>
              <MaterialIcons name="edit" size={24} color="blue"/>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>deleteitem(item.id)}>
              <AntDesign name="delete" size={24} color="red"/>
            </TouchableOpacity>
          </View>
        </View>

        )}
      />

      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input}
          placeholder="Type your note here..."
          value={note}
          onChangeText={setNote}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={addTodo}>
        <AntDesign name="plus" size={23} color="white" />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 10,
  },
  list: {
    flex: 1,
  },
  note: {
    fontSize: 16,
    fontWeight:'bold',

  },
  inputContainer: {
    position: 'absolute',
    bottom: 20,
    left: 10,
    right: 10,
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  button: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    backgroundColor: '#333',
    borderRadius: 25,
    padding: 10,
  },
  cards: {
    backgroundColor:'white',
    flexDirection:'row',
    padding:10,
    borderRadius:12,
    marginTop:10,
    justifyContent:'space-between',
    height:70,
    alignItems:'center',
    paddingHorizontal:20,
  },
  completedCard: {
    backgroundColor:'#adf0be'
  },
  actions: {
    flexDirection:'row',
    justifyContent:'space-between',
    gap:10,
  },
});