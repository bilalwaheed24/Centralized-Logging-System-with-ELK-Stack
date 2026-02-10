# Centralized Logging System with ELK Stack

This project sets up a centralized logging system using the ELK (Elasticsearch, Logstash, Kibana) stack with Filebeat, deployed via Docker Compose.

## Project Overview

The goal of this project is to collect logs from applications, process and analyze them, and visualize results for real-time monitoring and troubleshooting.

![ELK Stack Architecture](images/architecture.png)

## Technologies Used

- **Elasticsearch**: For storing and indexing logs efficiently.
- **Logstash**: To process and transform log data.
- **Kibana**: To visualize log data and create dashboards.
- **Filebeat**: Lightweight shipper to forward logs.
- **Docker**: Containerized deployment.

## Getting Started

### Prerequisites

- Docker and Docker Compose installed.

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/bilalwaheed24/Centralized-Logging-System-with-ELK-Stack.git
    cd Centralized-Logging-System-with-ELK-Stack
    ```

2.  Start the stack:
    ```bash
    docker-compose up -d --build
    ```

3.  Access Kibana:
    - Open `http://localhost:5601` in your browser.

4.  Verify Logs:
    - Go to **Stack Management** > **Index Patterns**.
    - Create a pattern for `logstash-*`.
    - Go to **Discover** to see real-time logs from the sample Node.js application.

## Architecture

1.  **Application**: Generates logs.
2.  **Filebeat**: Reads logs and ships them to Logstash.
3.  **Logstash**: Parses logs (grok/json) and sends them to Elasticsearch.
4.  **Elasticsearch**: Indexes and stores data.
5.  **Kibana**: Visualizes the data.
