import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from 'react-native';

import { useExpenses } from '@/src/context/ExpensesContext';

import { styles } from './styles';

const ERROR_MESSAGE = 'Preencha a descricao e informe um valor maior que zero.';

function parseValue(value: string) {
  return Number(value.replace(',', '.'));
}

export default function AdcGastos() {
  const { addExpense } = useExpenses();
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  function saveExpense() {
    const cleanDescription = description.trim();
    const numericValue = parseValue(value);

    if (!cleanDescription || !Number.isFinite(numericValue) || numericValue <= 0) {
      setError(ERROR_MESSAGE);
      return;
    }

    addExpense(cleanDescription, numericValue);
    router.back();
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Descricao</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Ex: mercado"
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Valor</Text>
          <TextInput
            value={value}
            onChangeText={setValue}
            keyboardType="decimal-pad"
            placeholder="Ex: 45,90"
            style={styles.input}
          />
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Pressable
          accessibilityRole="button"
          onPress={saveExpense}
          style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}
        >
          <Text style={styles.saveButtonText}>Salvar</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
