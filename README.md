# 🚀 Multi-Tier Microservices Monitoring Stack
    Yeh project ek industry-standard architecture hai jo scalability aur observability ko madd-e-nazar rakh kar banaya gaya hai. Isme humne Docker ke core concepts (Networking, Volumes, Orchestration) ko            implement kiya hai.

## 🏗 Project Architecture
### Project 5 main components par mushtamil hai:
1. Frontend/Entry Point (Nginx): Yeh hamara "Traffic Police" hai jo port 80 par requests leta hai aur sahi container tak bhejta hai.
2. Backend (Node.js): Hamara logic aur API layer.
3. Database (MongoDB): Data store karne ke liye.
4. Monitoring (Prometheus): Hamare containers se "Metrics" (performance data) collect karta hai.
5. Visualization (Grafana): Prometheus ke data ko graphs mein dikhata hai.

## 📂 File-by-File Detail (The "Why")
### 1. docker-compose.yml
Yeh hamara Orchestrator hai. Iska kaam saari services ko ek saath up karna hai.

networks: Humne default network use kiya taake containers ek dusre ko unke "Service Name" se pehchan sakein (e.g., Backend db ko mongodb://db:27017 se dhoondta hai).

volumes: MongoDB ke liye humne mongo-data volume banaya taake agar container delete ho jaye, toh hamara database ka data mahfooz rahe.

healthcheck: Yeh ensure karta hai ke Backend tabhi chale jab Database puri tarah ready ho.

### 2. backend/Dockerfile
Isme humne Multi-stage Build use kiya hai:

Stage 1 (Builder): Sirf dependencies install karne ke liye.

Stage 2 (Final): Sirf zaroori files copy karta hai taake hamari final Docker image ka size chota rahe (Industry practice).

### 3. nginx/nginx.conf
Isko Reverse Proxy kehte hain.

Humne ports 3000, 3001 aur 9090 ko bahar se block kar diya aur sirf port 80 rakha.

Routing: /api/ ki request Backend ko jati hai, /grafana/ ki Grafana ko. Is se security barhti hai kyunke database aur monitoring tools direct internet par expose nahi hote.

### 4. prometheus/prometheus.yml
Yeh Prometheus ki configuration hai.

Humne isme scrape_configs set kiya hai jo har 5 seconds baad hamare Node.js app se metrics (CPU, RAM usage) khinchta hai.

🛠 How to Run
Clone the repository.

Sab kuch up karein:

Bash
docker-compose up -d --build
Access points:

App: http://localhost/api/

Grafana: http://localhost/grafana/ (User/Pass: admin/admin)

Prometheus: http://localhost/metrics-ui/

💡 Key Learning from Errors
Is project ke dauran humne in errors ko handle kiya:

502 Bad Gateway: Jab Nginx ko backend nahi mil raha tha (Networking issue).

404 Not Found: Jab Prometheus ko sub-path (/metrics-ui/) ka pata nahi tha (Path prefix issue).

Data Loss: Jab Volume mapping ke baghair container delete kiya toh data gaya (Persistence issue).
