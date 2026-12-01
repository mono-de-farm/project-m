import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e293b',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
    titulo: {
    fontSize: 32,
    color: '#4682b4',
    fontWeight: 'bold',
    fontStyle: 'italic',
    letterSpacing: 2,
    marginBottom: 20, 
  },
  subtitulo: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  counterContainer: {
    alignItems: 'center',
  },
  counterText: {
    fontSize: 24,
    color: '#ffffff',
    marginBottom: 16,
  },
  counterBold: {
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    minWidth: 50,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  clockText: {
    fontSize: 28,
    color: '#e9d5ff',
    fontWeight: 'bold',
    marginBottom: 15,
}});

