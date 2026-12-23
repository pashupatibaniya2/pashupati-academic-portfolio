// Key: a unique part of the publication title (lower case).
export const summaries: Record<string, string> = {
  "dynamic load balancing": "Looks at dynamic approaches to distributing traffic in software-defined networks.",
  "performance analysis of existing": "Analyses an existing SDN load-balancing controller using Mininet.",
  "associated challenges": "Surveys SDN applications and the challenges of deploying them, including security.",
  "particle swarm": "Compares two optimisation methods for 5G and 6G wireless networks.",
  "enhancing healthcare": "Explores blockchain for privacy, security and interoperability of health data.",
  "blockchain based security framework": "Proposes blockchain-based security for Internet of Medical Things applications.",
  "sustainable framework": "Presents a blockchain security framework for IoMT in Industry 5.0.",
  "electronic medical records": "Presents a blockchain-based framework for electronic medical records.",
  "security challenges and opportunities": "Discusses security challenges and opportunities in the Internet of Things.",
  "detection of dos": "Applies machine learning and blockchain to attack detection in medical IoT networks.",
  "entropy": "Reviews entropy-based methods for detecting DDoS attacks.",
  "cryptstego": "Combines Blowfish encryption with least-significant-bit steganography to protect communications.",
  "secure cloud computing": "Examines cryptography for securing cloud computing.",
  "cloud-based watermarking": "Discusses security challenges in cloud-based watermarking.",
  "medical imaging": "Discusses the impact of AI and machine learning on medical imaging.",
  "breast cancer": "Uses the Random Forest algorithm to improve detection accuracy.",
  "propaganda": "Presents a multifaceted approach to identifying propaganda on social networks.",
  "colorization": "Studies enhancement techniques using deep convolutional GANs.",
  "stock investment": "Covers fundamental, technical and sentiment analysis techniques.",
  "graph neural networks": "Explores graph neural networks in quantum NLP for risk management in banking."
};
export const summaryFor = (item: string) => Object.entries(summaries).find(([k]) => item.toLowerCase().includes(k))?.[1];
