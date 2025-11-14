import React from "react";
import { Card, Text, Button, HStack } from "native-base";

export default function TratamentoCard({ tratamento, onRemover }) {
  return (
    <Card p={4} mb={2}>
      <Text bold>{tratamento.nome}</Text>
      <Text>{tratamento.descricao}</Text>
      <Text>Preço: R$ {tratamento.preco.toFixed(2)}</Text>
      <Text>Duração: {tratamento.duracao}</Text>
      <HStack justifyContent="flex-end" mt={2}>
        <Button colorScheme="red" size="sm" onPress={onRemover}>
          Remover
        </Button>
      </HStack>
    </Card>
  );
}
