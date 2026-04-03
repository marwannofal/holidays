# Use an official, lightweight Python image
FROM python:3.11-slim

# Set the working directory inside the container
WORKDIR /app

# Copy the requirements file and install dependencies
COPY req.txt .
RUN pip install --no-cache-dir -r req.txt

# Copy the actual Python API code
COPY main.py .

# Command to run the FastAPI server, exposing it on port 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]