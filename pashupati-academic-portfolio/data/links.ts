// Key: a unique part of the publication's title (lower case).
export const links: Record<string, string> = {
  "enhancing healthcare": "https://ieeexplore.ieee.org/abstract/document/10986335",
  "electronic medical records": "https://link.springer.com/chapter/10.1007/978-3-031-82377-0_47",
  "particle swarm": "https://ieeexplore.ieee.org/abstract/document/10863550",
  "detection of dos": "https://ieeexplore.ieee.org/abstract/document/10863359",
  "colorization": "https://ieeexplore.ieee.org/abstract/document/10402312",
  "blockchain based security framework": "https://dl.acm.org/doi/abs/10.1145/3633598.3633611",
  "entropy": "https://ieeexplore.ieee.org/abstract/document/10428656",
  "security challenges and opportunities": "https://ieeexplore.ieee.org/abstract/document/10486356",
  "stock investment": "https://ieeexplore.ieee.org/abstract/document/10739294",
  "associated challenges": "https://link.springer.com/chapter/10.1007/978-3-031-56728-5_45",
  "cryptstego": "https://link.springer.com/chapter/10.1007/978-3-031-56728-5_44",
  "dynamic load balancing": "https://link.springer.com/chapter/10.1007/978-981-99-8976-8_41",
  "breast cancer": "https://link.springer.com/chapter/10.1007/978-3-031-70924-1_24",
  "propaganda": "https://link.springer.com/chapter/10.1007/978-3-031-70924-1_5",
  "performance analysis of existing": "https://link.springer.com/chapter/10.1007/978-3-031-70924-1_13",
  "secure cloud computing": "https://www.benthamdirect.com/content/books/9789815322644.chapter-2",
  "cloud-based watermarking": "https://www.igi-global.com/chapter/security-challenges-in-cloud-based-watermarking/388655",
  "graph neural networks": "https://link.springer.com/chapter/10.1007/978-3-031-88538-9_6",
  "medical imaging": "https://www.igi-global.com/chapter/the-impact-of-artificial-intelligence-and-machine-learning-in-medical-imaging/344672",
  "sustainable framework": "https://link.springer.com/chapter/10.1007/978-3-031-69336-6_17",
};
export const linkFor = (item: string) => Object.entries(links).find(([k]) => item.toLowerCase().includes(k))?.[1];
