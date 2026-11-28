export const starterJobs = [
  {
    id: 'backend-developer', title: 'Backend Developer', department: 'Engineering',
    location: 'TP. Hồ Chí Minh · Hybrid',
    summary: 'Phát triển và vận hành các dịch vụ phía máy chủ cho sản phẩm.',
    responsibilities: [
      'Xây dựng và bảo trì các tính năng phía máy chủ.',
      'Phối hợp với đội sản phẩm và kỹ thuật để đưa tính năng vào vận hành.',
      'Theo dõi, xử lý lỗi và cải thiện độ ổn định của hệ thống.',
    ],
    criteria: [
      { id: 'python', label: 'Python', weight: 25, required: true },
      { id: 'rest', label: 'REST API', weight: 20, required: true },
      { id: 'pgsql', label: 'PostgreSQL', weight: 20, required: true },
      { id: 'docker', label: 'Docker', weight: 15, required: true },
      { id: 'lambda', label: 'AWS Lambda', weight: 10, required: false },
      { id: 'git', label: 'Git', weight: 10, required: false },
    ],
  },
  {
    id: 'product-designer', title: 'Product Designer', department: 'Product & Design',
    location: 'Hà Nội · Làm việc từ xa',
    summary: 'Thiết kế trải nghiệm cho sản phẩm số cùng đội sản phẩm và kỹ thuật.',
    responsibilities: [
      'Tìm hiểu nhu cầu người dùng và đề xuất cách cải thiện trải nghiệm.',
      'Thiết kế, thử nghiệm và điều chỉnh các luồng sử dụng.',
      'Phối hợp với đội kỹ thuật để đưa thiết kế vào sản phẩm.',
    ],
    criteria: [
      { id: 'figma', label: 'Figma', weight: 25, required: true },
      { id: 'research', label: 'User research', weight: 25, required: true },
      { id: 'prototype', label: 'Prototyping', weight: 25, required: true },
      { id: 'system', label: 'Design system', weight: 25, required: false },
    ],
  },
]
