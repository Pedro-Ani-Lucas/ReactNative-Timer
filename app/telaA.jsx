import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  VirtualizedList,
} from "react-native";
import { useTheme } from "react-native-paper";
import ContatoItem from "./ContatoItem";

export default function TelaA() {
  const theme = useTheme();

  // 🔹 Estado para armazenar os dados
  const [contatos, setContatos] = useState([]);

  // 🔹 Estado para loading
  const [loading, setLoading] = useState(true);
  // 🔹 Função de sucesso

  function tratarSucesso(dados) {
    setContatos(dados);
    setLoading(false);
    console.log("Dados voltando...");
  }

  // 🔹 Função de erro
  function tratarErro(erro) {
    console.log("Erro ao buscar contatos:", erro);
    setLoading(false);
  }

  // 🔹 SIMULA uma chamada de API usando CALLBACK
  function buscarContatos(callbackSucesso, callbackErro) {
    setTimeout(() => {
      const erro = false; // altere para true para simular erro
      if (erro) {
        callbackErro("Erro ao buscar contatos");
      } else {
        const dados = [
          {
            id: "1",
            nome: "Alice",
            telefone: "11 99999-0001",
            avatar: "https://i.pravatar.cc/150?img=1",
          },
          {
            id: "2",
            nome: "Bruno",
            telefone: "11 99999-0002",
            avatar: "https://i.pravatar.cc/150?img=2",
          },
          {
            id: "3",
            nome: "Carla",
            telefone: "11 99999-0003",
            avatar: "https://i.pravatar.cc/150?img=3",
          },
          {
            id: "4",
            nome: "Diego",
            telefone: "11 99999-0004",
            avatar: "https://i.pravatar.cc/150?img=4",
          },
          {
            id: "5",
            nome: "Elisa",
            telefone: "11 99999-0005",
            avatar: "https://i.pravatar.cc/150?img=5",
          },
        ];
        callbackSucesso(dados); // ✅ sucesso
      }
    }, 2000);
  }

  // 🔹 Função que dispara a busca
  function carregarDados() {
    console.log("carregarDados...");
    setLoading(true);
    // chamada com callbacks
    buscarContatos(tratarSucesso, tratarErro);
  }

  // 🔹 Executa ao carregar a tela
  useEffect(() => {
    carregarDados();
  }, []);

  // 🔹 Funções obrigatórias do VirtualizedList
  const getItem = (data, index) => data[index];
  const getItemCount = (data) => data.length;

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.areaLista}>
        {/* 🔹 Loading */}
        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" />
            <Text>Carregando contatos...</Text>
          </View>
        ) : null}
        {/* 🔹 Lista */}
        {!loading ? (
          <VirtualizedList
            data={contatos}
            initialNumToRender={5}
            renderItem={({ item, index }) => (
              <ContatoItem item={item} index={index} />
            )}
            keyExtractor={(item) => item.id}
            getItem={getItem}
            getItemCount={getItemCount}
            contentContainerStyle={styles.lista}
            showsVerticalScrollIndicator={false}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  areaLista: {
    flex: 1,
    margin: 14,
    backgroundColor: "#F5F5F5",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingTop: 10,
  },

  lista: {
    paddingBottom: 10,
  },

  loading: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    gap: 10,
  },
});
