import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/native';

import {
  addTemplate,
  updateTemplate,
  NotificationTemplate,
} from '../app/slices/templateSlice';
import {RootState} from '../app/store';

const TemplateEditorScreen: React.FC = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const templateId: string | undefined = route.params?.templateId;

  const existingTemplate = useSelector((state: RootState) =>
    state.templates.templates.find((t: { id: string | undefined; }) => t.id === templateId),
  );

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [payload, setPayload] = useState<Record<string, string>>({});

  const [keyInput, setKeyInput] = useState('');
  const [valueInput, setValueInput] = useState('');

  useEffect(() => {
    if (existingTemplate) {
      setTitle(existingTemplate.title);
      setMessage(existingTemplate.message);
      setPayload(existingTemplate.payload);
    }
  }, [existingTemplate]);

  const addPayloadItem = () => {
    if (!keyInput || !valueInput) {
      return;
    }
    setPayload(prev => ({
      ...prev,
      [keyInput]: valueInput,
    }));
    setKeyInput('');
    setValueInput('');
  };

  const handleSave = () => {
    if (!title || !message) {
      return;
    }

    const template: NotificationTemplate = {
      id: templateId ?? Date.now().toString(),
      title,
      message,
      payload,
    };

    if (templateId) {
      dispatch(updateTemplate(template));
    } else {
      dispatch(addTemplate(template));
    }

    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Notification title"
      />

      <Text style={styles.label}>Message</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        value={message}
        onChangeText={setMessage}
        placeholder="Notification message"
        multiline
      />

      <Text style={styles.label}>Payload</Text>

      {Object.entries(payload).map(([key, value]) => (
        <View key={key} style={styles.payloadRow}>
          <Text style={styles.payloadKey}>{key}</Text>
          <Text style={styles.payloadValue}>{value}</Text>
        </View>
      ))}

      <View style={styles.payloadInputRow}>
        <TextInput
          style={[styles.input, styles.payloadInput]}
          placeholder="Key"
          value={keyInput}
          onChangeText={setKeyInput}
        />
        <TextInput
          style={[styles.input, styles.payloadInput]}
          placeholder="Value"
          value={valueInput}
          onChangeText={setValueInput}
        />
      </View>

      <TouchableOpacity
        style={styles.addPayloadButton}
        onPress={addPayloadItem}>
        <Text style={styles.addPayloadText}>+ Add Payload</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Template</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default TemplateEditorScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  label: {
    fontWeight: '600',
    marginBottom: 6,
    color: '#111827',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    padding: 10,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  multiline: {
    height: 80,
    textAlignVertical: 'top',
  },
  payloadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  payloadKey: {
    fontWeight: '600',
    color: '#1F2933',
  },
  payloadValue: {
    color: '#4B5563',
  },
  payloadInputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  payloadInput: {
    flex: 1,
  },
  addPayloadButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  addPayloadText: {
    color: '#2563EB',
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 6,
  },
  saveButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
});
