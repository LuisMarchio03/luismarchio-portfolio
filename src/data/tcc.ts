export type Tcc = {
  title: string
  theme: string
  status: string
  areas: string[]
  abstract: string
  hypothesis: string
  method: string
  nextSteps: string[]
  stack: string[]
}

export const tcc: Tcc = {
  title:
    "Impacto dos Microsserviços na Escalabilidade e no Custo Operacional em Ambientes Cloud-Native",
  theme: "Aplicado à análise de imagens médicas no formato DICOM",
  status: "Proposta de pesquisa · TCC",
  areas: [
    "Arquitetura de Software",
    "Computação Distribuída",
    "Cloud Computing",
    "Machine Learning",
  ],
  abstract:
    "Proposta de pesquisa que compara arquiteturas monolíticas e baseadas em microsserviços aplicadas a um sistema de machine learning para análise de imagens médicas no formato DICOM. A investigação usa uma infraestrutura cloud-native — containers Docker, orquestração via Kubernetes e observabilidade com Prometheus e Grafana — avaliando desempenho, escalabilidade e custo operacional sob três níveis de carga (baixa, média e alta). O tema dialoga diretamente com o projeto BrigidAI, que é o sistema onde essa comparação pretende ser exercitada.",
  hypothesis:
    "Microsserviços tendem a entregar mais escalabilidade e resiliência, mas cobram isso em complexidade de gestão e custo operacional. A hipótese é que esse trade-off só compensa a partir de certo nível de carga — e o estudo quer mapear onde fica esse ponto, em vez de repetir o senso comum de que microsserviço é sempre a resposta.",
  method:
    "Mesmo fluxo de análise DICOM implementado nas duas arquiteturas, submetido a carga baixa, média e alta, com desempenho, escalabilidade e custo operacional medidos via Prometheus e Grafana.",
  nextSteps: [
    "Fechar o desenho experimental: métricas, cargas e critérios de comparação",
    "Implementar o fluxo DICOM nas versões monolítica e em microsserviços",
    "Rodar os testes de carga e coletar as métricas de observabilidade",
    "Analisar os trade-offs e escrever os resultados — sejam eles quais forem",
  ],
  stack: ["Docker", "Kubernetes", "Prometheus", "Grafana", "DICOM", "TensorFlow"],
}

export const brigidai = {
  title: "BrigidAI",
  tagline: "Plataforma de análise de imagens médicas DICOM com ML",
  status: "Em desenvolvimento",
  desc: "Plataforma em desenvolvimento para análise de imagens médicas no formato DICOM com apoio de machine learning: upload e armazenamento seguros, pré-processamento, inferência com modelos de IA e interface web para visualização e revisão. É o sistema que dá corpo à proposta de TCC — a arquitetura dele é o objeto de estudo, não um produto acabado.",
  highlights: [
    "Upload e armazenamento seguros de exames DICOM",
    "Pré-processamento das imagens antes da inferência",
    "Inferência com modelos de ML via API",
    "Visualização avançada e revisão dos exames na interface web",
    "Infraestrutura pensada para Kubernetes, com Prometheus e Grafana",
  ],
  tech: [
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "Golang",
    "Microsserviços",
    "Cloud",
    "DevOps",
  ],
  image: "/BrigidAI.png",
  imageAlt:
    "Interface atual da plataforma BrigidAI, com lista de exames DICOM de exemplo",
}
