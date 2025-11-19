import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from './styles';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export function Button({ title, onPress, disabled = false }: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        disabled ? styles.containerDisabled : styles.containerEnabled,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}