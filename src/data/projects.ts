import type { ProjectCaseStudy } from '../types/portfolio';

export const projectsList: ProjectCaseStudy[] = [
  {
    id: 'terrascope-ai',
    slug: 'terrascope-ai',
    title: 'TerraScope AI',
    subtitle: 'AI-Powered Climate Analytics Web Platform',
    duration: '08/2026 – 10/2026',
    category: 'LLM Engineering & Geospatial ML',
    shortDescription:
      'Cloud-deployed climate intelligence platform combining HDBSCAN city zoning on Google Earth Engine with LangChain, vector retrieval, and Gemini for zone-wise climate risk strategies.',
    technologies: [
      'Python',
      'Google Cloud (GCP)',
      'LangChain',
      'Gemini',
      'Vector Databases',
      'Google Earth Engine',
      'HDBSCAN',
      'Google Maps API',
      'D3.js',
    ],
    problemStatement:
      'Addressing regional climate challenges across India requires connecting large-scale satellite and spatial datasets with actionable, localized risk assessments rather than static aggregate reports.',
    architectureOverview:
      'Spatial indicators extracted from Google Earth Engine are clustered into distinct urban zones using HDBSCAN on Google Cloud. Zone attributes and environmental context are indexed into a vector database queried through LangChain and Gemini to generate zone-specific risk analyses and development strategies, rendered interactively with Google Maps API and D3.js.',
    architectureNodes: [
      { id: 'gee', label: 'Google Earth Engine', sublabel: 'Spatial Analytics', layer: 'input' },
      { id: 'hdbscan', label: 'HDBSCAN Clustering', sublabel: 'Automated City Zoning', layer: 'processing' },
      { id: 'rag', label: 'LangChain + Vector DB', sublabel: 'Gemini Reasoning', layer: 'intelligence' },
      { id: 'viz', label: 'Maps API & D3.js', sublabel: 'Zone Risk UI', layer: 'output' },
    ],
    implementationDetails: [
      'Built automated city zoning using density-based spatial clustering (HDBSCAN) paired with large-scale spatial analytics on Google Earth Engine.',
      'Deployed backend analytics workflows on Google Cloud Platform (GCP).',
      'Integrated LangChain, vector databases, and Gemini for semantic retrieval, natural-language query answering, and generation of zone-wise climate risk and development strategies.',
      'Implemented interactive spatial and statistical visualizations using Google Maps API and D3.js.',
    ],
    engineeringChallenges: [
      'Bridging multi-dimensional spatial clustering outputs from Earth Engine with structured natural-language context suitable for LLM retrieval.',
      'Validating that automated city zones remained coherent and interpretable across diverse geographic regions.',
    ],
    keyTechnicalDecisions: [
      'Used HDBSCAN instead of fixed-k clustering so urban zones adapt naturally to varying spatial densities without pre-specifying cluster counts.',
      'Evaluated clustering quality and spatial model performance systematically within the ML pipeline prior to strategy generation.',
    ],
    // Add githubUrl / liveUrl when repository or demo links are ready
  },
  {
    id: 'handwritten-doc-qa',
    slug: 'handwritten-doc-qa',
    title: 'Handwritten Document Question Answering',
    subtitle: 'Fine-Tuned Telugu OCR & Retrieval-Augmented Generation System',
    duration: '03/2026 – 05/2026',
    category: 'RAG & Domain-Adapted OCR',
    shortDescription:
      'End-to-end RAG pipeline for handwritten documents featuring a fine-tuned EasyOCR model for Telugu script, Sentence-BERT embeddings, and Chroma vector search.',
    technologies: [
      'Python',
      'EasyOCR',
      'Sentence-BERT',
      'Chroma',
      'LangChain',
      'RAG',
      'CER / WER Evaluation',
    ],
    problemStatement:
      'Off-the-shelf OCR engines struggle with domain-specific handwritten scripts, producing noisy text that breaks downstream search and question answering over physical or scanned records.',
    architectureOverview:
      'Scanned handwritten documents undergo image preprocessing before text extraction via a fine-tuned EasyOCR recognition model. Extracted passages are embedded using Sentence-BERT, indexed inside a Chroma vector store, and orchestrated through LangChain for document-grounded question answering.',
    architectureNodes: [
      { id: 'preprocess', label: 'OCR Preprocessing', sublabel: 'Handwritten Scans', layer: 'input' },
      { id: 'easyocr', label: 'Fine-Tuned EasyOCR', sublabel: 'Telugu Recognition', layer: 'processing' },
      { id: 'chroma', label: 'Sentence-BERT + Chroma', sublabel: 'Semantic Indexing', layer: 'intelligence' },
      { id: 'qa', label: 'LangChain RAG', sublabel: 'Grounded Answers', layer: 'output' },
    ],
    implementationDetails: [
      'Fine-tuned the EasyOCR recognition model on a domain-specific Telugu handwritten dataset to improve character and word recognition fidelity.',
      'Benchmarked OCR recognition quality quantitatively using Character Error Rate (CER) and Word Error Rate (WER).',
      'Built an OCR preprocessing stage followed by dense semantic indexing with Sentence-BERT embeddings and Chroma vector search.',
      'Connected retrieval outputs to a LangChain RAG pipeline for automated, document-grounded question answering.',
    ],
    engineeringChallenges: [
      'Handling handwriting variability and stroke noise in Telugu script without degrading downstream embedding quality.',
      'Ensuring retrieved chunks preserved sufficient context from noisy OCR transcriptions for accurate question answering.',
    ],
    keyTechnicalDecisions: [
      'Fine-tuned the OCR recognition stage directly on domain-specific handwritten samples and tracked CER/WER rather than relying solely on post-hoc LLM correction.',
      'Paired Sentence-BERT embeddings with Chroma vector storage to separate semantic indexing from answer synthesis.',
    ],
    results: [
      'Achieved 90%+ retrieval accuracy across indexed document queries.',
      'Reduced manual document search effort by 75% by automating semantic indexing, context retrieval, and document-grounded QA.',
    ],
  },
  {
    id: 'nutrition-measure',
    slug: 'nutrition-measure',
    title: 'NutritionMeasure',
    subtitle: 'AI Food Analysis & Context-Aware Recommendation App',
    duration: '11/2025 – 12/2025',
    category: 'Multimodal AI & Full-Stack ML',
    shortDescription:
      'Full-stack React and FastAPI food-scanning platform combining InceptionV3/CNN+Random Forest classification for 3,000+ Indian dishes with PaddleOCR, Open Food Facts, and Gemini.',
    technologies: [
      'React',
      'FastAPI',
      'Python',
      'InceptionV3',
      'CNN + Random Forest',
      'PaddleOCR',
      'Open Food Facts API',
      'Gemini',
    ],
    problemStatement:
      'Packaged and regional foods—especially diverse Indian dishes—are poorly covered by single-input nutrition trackers that rely exclusively on barcodes or manual entry.',
    architectureOverview:
      'A React frontend captures dish photos, nutrition labels, or barcodes and routes them to a FastAPI backend. Visual inputs pass through an InceptionV3 + CNN/Random Forest pipeline for 3,000+ Indian food classes, labels pass through PaddleOCR, and barcodes query Open Food Facts. Extracted nutritional profiles are evaluated via an embedding-based scoring algorithm and Gemini for context-aware recommendations.',
    architectureNodes: [
      { id: 'capture', label: 'Image / Label / Barcode', sublabel: 'React Client', layer: 'input' },
      { id: 'vision', label: 'InceptionV3 + PaddleOCR', sublabel: 'CNN/RF & Barcode API', layer: 'processing' },
      { id: 'scoring', label: 'Embedding Scorer + Gemini', sublabel: 'Nutritional Analysis', layer: 'intelligence' },
      { id: 'fastapi', label: 'FastAPI Response', sublabel: 'Aware Recommendations', layer: 'output' },
    ],
    implementationDetails: [
      'Developed multi-modal food scanning supporting direct meal image recognition, packaged food-label extraction, and barcode scanning.',
      'Trained and combined InceptionV3 feature extraction with CNN and Random Forest classifiers to identify 3,000+ Indian food items.',
      'Integrated PaddleOCR for ingredient and nutrition-table extraction alongside the Open Food Facts API for packaged barcode lookups.',
      'Built an embedding-based nutritional scoring algorithm and integrated Gemini for AI-powered dietary analysis and context-aware recommendations behind FastAPI and React.',
    ],
    engineeringChallenges: [
      'Unifying three heterogeneous ingestion paths (dish photography, OCR nutrition labels, and structured barcode lookups) into a consistent evaluation schema.',
      'Classifying high visual variance across 3,000+ regional Indian food items.',
    ],
    keyTechnicalDecisions: [
      'Combined deep visual representations (InceptionV3 / CNN) with Random Forest classification to handle fine-grained Indian food categorization.',
      'Designed an embedding-based scoring layer to ground Gemini recommendations in structured nutritional signals rather than unguided text generation.',
    ],
  },
];
