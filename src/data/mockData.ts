import { Summary, Quiz, Flashcard, DashboardStats, ChatMessage } from '../types';

// Mock Dashboard Statistics
export const mockDashboardStats: DashboardStats = {
  totalPDFs: 12,
  quizzesGenerated: 24,
  flashcardsCount: 156,
  studyTime: '23h 45m',
};

// Mock Summaries
export const mockSummaries: Summary[] = [
  {
    id: '1',
    pdfId: 'pdf1',
    projectId: 'project1',
    fileIds: ['pdf1'],
    chapter: 'Introduction to Machine Learning',
    content: 'Machine Learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing computer programs that can access data and use it to learn for themselves. The process of learning begins with observations or data, such as examples, direct experience, or instruction, in order to look for patterns in data and make better decisions in the future.',
    generatedAt: '2026-01-28T10:00:00Z',
  },
  {
    id: '2',
    pdfId: 'pdf1',
    projectId: 'project1',
    fileIds: ['pdf1'],
    chapter: 'Supervised Learning',
    content: 'Supervised learning is the machine learning task of learning a function that maps an input to an output based on example input-output pairs. It infers a function from labeled training data consisting of a set of training examples. In supervised learning, each example is a pair consisting of an input object and a desired output value. Common algorithms include Linear Regression, Logistic Regression, Decision Trees, Random Forest, and Support Vector Machines.',
    generatedAt: '2026-01-28T10:05:00Z',
  },
  {
    id: '3',
    pdfId: 'pdf1',
    projectId: 'project1',
    fileIds: ['pdf1'],
    chapter: 'Unsupervised Learning',
    content: 'Unsupervised learning is a type of machine learning that looks for previously undetected patterns in a data set with no pre-existing labels. Unlike supervised learning, unsupervised learning algorithms are given data that does not include target outputs. The algorithm must figure out what is being shown by exploring the data and finding structure within it. Common techniques include clustering (K-means, Hierarchical), dimensionality reduction (PCA, t-SNE), and association rule learning.',
    generatedAt: '2026-01-28T10:10:00Z',
  },
  {
    id: '4',
    pdfId: 'pdf1',
    projectId: 'project1',
    fileIds: ['pdf1'],
    chapter: 'Neural Networks',
    content: 'Neural networks are computing systems inspired by biological neural networks. They consist of interconnected nodes (neurons) organized in layers. Each connection can transmit a signal from one neuron to another. The receiving neuron processes the signal and signals downstream neurons. Neural networks learn by adjusting the weights of connections between neurons based on the error of the output compared to the expected result.',
    generatedAt: '2026-01-28T10:15:00Z',
  },
];

// Mock Quiz
export const mockQuiz: Quiz = {
  id: 'quiz1',
  pdfId: 'pdf1',
  projectId: 'project1',
  fileIds: ['pdf1'],
  title: 'Machine Learning Basics Quiz',
  createdAt: '2026-01-28T11:00:00Z',
  questions: [
    {
      id: 'q1',
      question: 'What is Machine Learning?',
      options: [
        'A type of hardware',
        'A subset of AI that enables systems to learn from data',
        'A programming language',
        'A database system',
      ],
      correctAnswer: 1,
      explanation: 'Machine Learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed.',
    },
    {
      id: 'q2',
      question: 'Which of the following is an example of supervised learning?',
      options: [
        'Clustering customers by behavior',
        'Predicting house prices based on historical data',
        'Finding patterns in social media data',
        'Anomaly detection',
      ],
      correctAnswer: 1,
      explanation: 'Predicting house prices is supervised learning because it uses labeled training data (historical prices) to learn the relationship between features and target values.',
    },
    {
      id: 'q3',
      question: 'What is the main characteristic of unsupervised learning?',
      options: [
        'It requires labeled data',
        'It finds patterns in data without pre-existing labels',
        'It only works with images',
        'It cannot be used for clustering',
      ],
      correctAnswer: 1,
      explanation: 'Unsupervised learning works with unlabeled data and tries to find hidden patterns or structures within the data.',
    },
    {
      id: 'q4',
      question: 'Neural networks are inspired by:',
      options: [
        'Computer circuits',
        'Mathematical equations',
        'Biological neural networks in the brain',
        'Tree structures',
      ],
      correctAnswer: 2,
      explanation: 'Neural networks are computing systems inspired by the biological neural networks that constitute animal brains.',
    },
    {
      id: 'q5',
      question: 'Which algorithm is commonly used in supervised learning?',
      options: [
        'K-means clustering',
        'Linear Regression',
        'PCA',
        't-SNE',
      ],
      correctAnswer: 1,
      explanation: 'Linear Regression is a supervised learning algorithm used for predicting continuous values based on input features.',
    },
  ],
};

// Mock Flashcards
export const mockFlashcards: Flashcard[] = [
  {
    id: 'fc1',
    pdfId: 'pdf1',
    projectId: 'project1',
    fileIds: ['pdf1'],
    question: 'What is Machine Learning?',
    answer: 'A subset of AI that enables systems to learn and improve from experience without being explicitly programmed.',
    difficulty: 'easy',
  },
  {
    id: 'fc2',
    pdfId: 'pdf1',
    projectId: 'project1',
    fileIds: ['pdf1'],
    question: 'Define Supervised Learning',
    answer: 'A type of machine learning where the algorithm learns from labeled training data and makes predictions based on that learning.',
    difficulty: 'medium',
  },
  {
    id: 'fc3',
    pdfId: 'pdf1',
    projectId: 'project1',
    fileIds: ['pdf1'],
    question: 'What is the difference between classification and regression?',
    answer: 'Classification predicts discrete class labels (categories), while regression predicts continuous values (numbers).',
    difficulty: 'medium',
  },
  {
    id: 'fc4',
    pdfId: 'pdf1',
    projectId: 'project1',
    fileIds: ['pdf1'],
    question: 'What is overfitting in machine learning?',
    answer: 'When a model learns the training data too well, including noise and outliers, resulting in poor performance on new, unseen data.',
    difficulty: 'hard',
  },
  {
    id: 'fc5',
    pdfId: 'pdf1',
    projectId: 'project1',
    fileIds: ['pdf1'],
    question: 'Name three common clustering algorithms',
    answer: 'K-means, Hierarchical Clustering, and DBSCAN (Density-Based Spatial Clustering of Applications with Noise).',
    difficulty: 'medium',
  },
  {
    id: 'fc6',
    pdfId: 'pdf1',
    projectId: 'project1',
    fileIds: ['pdf1'],
    question: 'What is a Neural Network activation function?',
    answer: 'A mathematical function applied to a neuron\'s output that introduces non-linearity, allowing the network to learn complex patterns. Common examples: ReLU, Sigmoid, Tanh.',
    difficulty: 'hard',
  },
];

// Mock Chat Messages
export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg1',
    role: 'assistant',
    content: 'Hello! I\'m your AI learning assistant. I can help you understand the content from your uploaded PDFs. What would you like to learn about today?',
    timestamp: '2026-02-01T09:00:00Z',
  },
];
