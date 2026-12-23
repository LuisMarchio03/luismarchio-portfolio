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
    "Arquitetura e MLOps para Classificação de Imagens de RM no Diagnóstico da Doença de Parkinson",
  theme:
    "TCC em Sistemas de Informação — UNIFIMES (2025), orientação de Rodolfo Souza Frutuoso",
  status: "TCC · 2025",
  areas: [
    "Arquitetura de Software",
    "MLOps",
    "Deep Learning",
    "Imagens Médicas",
  ],
  abstract:
    "O trabalho descreve a criação da plataforma BrigidAI: arquitetura modular e práticas de MLOps para o diagnóstico assistido da Doença de Parkinson a partir de imagens de ressonância magnética. Implementada em C#/.NET com ML.NET, a plataforma combina CNNs com backbone ResNet50, um modelo ensemble e um baseline em RandomForest, com pipeline de coleta, pré-processamento DICOM, treinamento, validação, deploy e monitoramento contínuo. Os experimentos iniciais usaram conjunto sintético para validação funcional — prova de conceito robusta, ainda sem validação clínica em bases reais.",
  hypothesis:
    "O diagnóstico de Parkinson é clínico e a ressonância magnética entra como apoio. O desafio do trabalho é duplo: classificar imagens de RM com redes profundas sem cair na caixa-preta, e manter esse modelo confiável fora do laboratório — com reprodutibilidade, monitoramento, explicabilidade e governança de dados sensíveis de saúde.",
  method:
    "Arquitetura em cinco camadas (API, dados, dados médicos, ML e treinamento) em ASP.NET Core. Imagens DICOM são normalizadas e redimensionadas para 224×224×3; o ParkinsonCNN usa transfer learning com ResNet50, comparado a um ensemble e a um baseline RandomForest, com métricas clínicas — acurácia, sensibilidade, especificidade, F1-Score e AUC-ROC — além de calibração probabilística e validação leave-one-center-out.",
  nextSteps: [
    "Validar em bases reais, como a PPMI, com segregação por paciente e centro",
    "Reforçar explicabilidade (Grad-CAM, SHAP) e calibração das probabilidades",
    "Sustentar MLOps em produção: monitoramento de drift, auditoria e retreino com feedback clínico",
    "Adequar governança e conformidade (LGPD) para uso em ambiente hospitalar",
  ],
  stack: [
    "C#/.NET",
    "ML.NET",
    "ResNet50",
    "DICOM",
    "Docker",
    "Kubernetes",
    "Prometheus",
    "Grafana",
  ],
}

export const brigidai = {
  title: "BrigidAI",
  tagline: "Plataforma do TCC: classificação de RM para apoio ao diagnóstico de Parkinson",
  status: "Prova de conceito",
  desc: "A BrigidAI é a plataforma construída no TCC: recebe imagens de ressonância magnética em DICOM, pré-processa, classifica com modelos de deep learning e devolve probabilidade e metadados para auditoria. Arquitetura modular em C#/.NET com práticas de MLOps do treinamento ao monitoramento — prova de conceito validada funcionalmente, não produto clínico.",
  highlights: [
    "Ingestão DICOM com extração segura de metadados e anonimização",
    "ParkinsonCNN com ResNet50, ensemble e baseline RandomForest",
    "API REST de inferência individual e em lote (ASP.NET Core)",
    "Pipeline MLOps: versionamento, validação, deploy e monitoramento",
    "Métricas clínicas, calibração e explicabilidade no desenho da avaliação",
  ],
  tech: [
    "C#/.NET",
    "ASP.NET Core",
    "ML.NET",
    "ResNet50",
    "DICOM",
    "Docker",
    "Kubernetes",
    "MLOps",
  ],
  image: "/BrigidAI.png",
  imageAlt:
    "Interface atual da plataforma BrigidAI, com lista de exames DICOM de exemplo",
}
