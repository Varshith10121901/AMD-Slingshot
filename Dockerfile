# Use official Python runtime as a parent image
FROM python:3.10-slim

# Set the working directory in the container
WORKDIR /app

# Copy the backend requirements (we'll create a dummy one or install directly)
COPY backend/requirements.txt* /app/

# Install dependencies
RUN pip install --no-cache-dir fastapi uvicorn google-generativeai pydantic supabase

# Copy the current directory contents into the container at /app
COPY backend/ /app/backend/

# Expose port 8000 for FastAPI
EXPOSE 8000

# Run the application
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
