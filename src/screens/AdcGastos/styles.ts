import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
    padding: 20,
  },
  form: {
    gap: 18,
  },
  field: {
    gap: 8,
  },
  label: {
    color: '#172033',
    fontSize: 16,
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#ffffff',
    borderColor: '#ccd5e1',
    borderRadius: 8,
    borderWidth: 1,
    color: '#172033',
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  errorText: {
    backgroundColor: '#fde8e8',
    borderRadius: 8,
    color: '#9b1c1c',
    fontSize: 15,
    fontWeight: '600',
    padding: 12,
  },
  saveButton: {
    alignItems: 'center',
    backgroundColor: '#1f7a5a',
    borderRadius: 8,
    paddingVertical: 14,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.75,
  },
});
