import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
    padding: 20,
  },
  totalBox: {
    backgroundColor: '#16324f',
    borderRadius: 8,
    padding: 20,
  },
  totalLabel: {
    color: '#d9e6f2',
    fontSize: 15,
    fontWeight: '600',
  },
  totalValue: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '800',
    marginTop: 8,
  },
  addButton: {
    alignItems: 'center',
    backgroundColor: '#1f7a5a',
    borderRadius: 8,
    marginTop: 16,
    paddingVertical: 14,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  listContent: {
    gap: 12,
    paddingTop: 20,
    paddingBottom: 24,
  },
  expenseItem: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  expenseInfo: {
    flex: 1,
    paddingRight: 12,
  },
  expenseDescription: {
    color: '#172033',
    fontSize: 17,
    fontWeight: '700',
  },
  expenseValue: {
    color: '#475569',
    fontSize: 15,
    marginTop: 4,
  },
  deleteButton: {
    backgroundColor: '#c83737',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  deleteButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  emptyText: {
    color: '#64748b',
    fontSize: 16,
    marginTop: 36,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
});
