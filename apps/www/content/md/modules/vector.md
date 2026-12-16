# Openstead Vector

> Store, index, and query vector embeddings in Postgres with pgvector.

Openstead Vector uses pgvector so you can store vector embeddings alongside your transactional data in the same Postgres database. Powered by the pgvector extension, you can run similarity search using SQL.

## Key Features

- **pgvector integration**: store, index, and query vector embeddings directly in Postgres
- **Co-located data**: vector embeddings live alongside your relational data, joined with standard SQL
- **Multiple index types**: IVFFlat and HNSW indexes for fast approximate nearest neighbor search
- **Distance metrics**: cosine distance, L2 (Euclidean) distance, max inner product
- **Metadata filtering**: filter similarity queries by any column or JSONB metadata
- **Postgres clients**: query vectors from any SQL client
- **LLM integrations**: works with OpenAI, Hugging Face, Amazon SageMaker, LangChain, and more
- **Model integrations**: generate embeddings with a model of your choice
- **Postgres compatible**: query vectors with standard SQL tools
- **Access control**: use Postgres permissions and Row Level Security

## Common Use Cases

- Semantic search over documents, knowledge bases, or support tickets
- Retrieval-Augmented Generation (RAG) for LLM applications
- Image similarity detection
- Recommendation engines
- Auto-tagging and content classification
- ChatGPT plugins with long-term memory

## How It Works

1. Generate embeddings using any model (OpenAI, Hugging Face, Cohere, etc.)
2. Store embeddings in a Postgres table with a `vector` column
3. Create an HNSW or IVFFlat index for fast similarity search
4. Query with `<=>` (cosine), `<->` (L2), or `<#>` (inner product) operators
5. Combine with standard SQL: JOIN, WHERE, GROUP BY for hybrid queries

## Technical Details

- Extension: pgvector (open source)
- Dimensions and index limits: see pgvector documentation
- Index types: HNSW (recommended), IVFFlat
- Scaling: follows your Postgres project configuration
- Backups: depends on your Postgres project plan

## Links

- Documentation: https://github.com/pgvector/pgvector
- Projects: https://openstead-studio.onrender.com/organizations
