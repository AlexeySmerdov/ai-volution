export interface Course {
  id: string
  title: string
  description: string
  instructor: string
  price: number
  category: string
  level: 'beginner' | 'intermediate' | 'advanced'
  rating: number
  students: number
  duration: string
  lessons: number
  thumbnail: string
  status: 'popular' | 'new' | 'discount' | 'active' | 'completed'
}

// Функция для генерации красивых градиентных заглушек
const generateGradientThumbnail = (width: number, height: number, color1: string, color2: string) => {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${color2};stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#grad)"/>
      <circle cx="50%" cy="40%" r="20%" fill="rgba(255,255,255,0.2)"/>
      <rect x="20%" y="60%" width="60%" height="8%" rx="4%" fill="rgba(255,255,255,0.3)"/>
      <rect x="20%" y="70%" width="40%" height="4%" rx="2%" fill="rgba(255,255,255,0.2)"/>
    </svg>
  `)}`
}

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Современная веб-разработка с React',
    description: 'Полный курс по созданию современных веб-приложений с использованием React, Redux и современных инструментов разработки',
    instructor: 'Дмитрий Иванов',
    price: 12990,
    category: 'Программирование',
    level: 'intermediate',
    rating: 4.9,
    students: 3247,
    duration: '8 недель',
    lessons: 45,
    thumbnail: generateGradientThumbnail(361, 192, '#4F46E5', '#7C3AED'),
    status: 'popular'
  },
  {
    id: '2',
    title: 'UX/UI Дизайн интерфейсов',
    description: 'Изучите основы пользовательского опыта и создания современных интерфейсов в Figma от концепции до готового прототипа',
    instructor: 'Анна Смирнова',
    price: 9990,
    category: 'Дизайн',
    level: 'beginner',
    rating: 4.7,
    students: 1892,
    duration: '6 недель',
    lessons: 32,
    thumbnail: generateGradientThumbnail(361, 192, '#EC4899', '#F97316'),
    status: 'new'
  },
  {
    id: '3',
    title: 'Data Science и машинное обучение',
    description: 'Углубленный курс по анализу данных, машинному обучению и работе с большими данными на Python',
    instructor: 'Михаил Петров',
    price: 17493,
    category: 'Данные',
    level: 'advanced',
    rating: 4.8,
    students: 756,
    duration: '12 недель',
    lessons: 78,
    thumbnail: generateGradientThumbnail(361, 192, '#059669', '#0EA5E9'),
    status: 'discount'
  }
]

export const mockMyCourses: Course[] = [
  {
    id: '4',
    title: 'Современная веб-разработка',
    description: 'Урок 11 из 15: Работа с API',
    instructor: 'Дмитрий Иванов',
    price: 12990,
    category: 'Программирование',
    level: 'intermediate',
    rating: 4.9,
    students: 3247,
    duration: '8 недель',
    lessons: 15,
    thumbnail: generateGradientThumbnail(361, 128, '#10B981', '#3B82F6'),
    status: 'active'
  },
  {
    id: '5',
    title: 'UX/UI Дизайн интерфейсов',
    description: 'Урок 3 из 12: Основы UX исследований',
    instructor: 'Анна Смирнова',
    price: 9990,
    category: 'Дизайн',
    level: 'beginner',
    rating: 4.7,
    students: 1892,
    duration: '6 недель',
    lessons: 12,
    thumbnail: generateGradientThumbnail(361, 128, '#8B5CF6', '#EC4899'),
    status: 'active'
  },
  {
    id: '6',
    title: 'Основы баз данных',
    description: 'Завершен: 10 из 10 уроков',
    instructor: 'Сергей Морозов',
    price: 8990,
    category: 'Данные',
    level: 'beginner',
    rating: 4.6,
    students: 1543,
    duration: '4 недели',
    lessons: 10,
    thumbnail: generateGradientThumbnail(361, 128, '#F59E0B', '#EF4444'),
    status: 'completed'
  }
]

export const categories = [
  { name: 'Программирование', icon: '💻', count: 42, color: 'blue' as const },
  { name: 'Дизайн', icon: '🎨', count: 23, color: 'purple' as const },
  { name: 'Маркетинг', icon: '📈', count: 18, color: 'green' as const },
  { name: 'Данные', icon: '📊', count: 15, color: 'orange' as const },
  { name: 'Бизнес', icon: '💼', count: 21, color: 'red' as const },
  { name: 'DevOps', icon: '⚙️', count: 8, color: 'indigo' as const }
]

// Функция для генерации аватаров пользователей
const generateAvatar = (size: number, bgColor: string) => {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50%" cy="50%" r="50%" fill="${bgColor}"/>
      <circle cx="50%" cy="35%" r="25%" fill="rgba(255,255,255,0.3)"/>
      <rect x="35%" y="65%" width="30%" height="15%" rx="7.5%" fill="rgba(255,255,255,0.4)"/>
    </svg>
  `)}`
}

export const instructors = [
  {
    name: 'Дмитрий Иванов',
    role: 'Senior Fullstack Developer',
    rating: 4.9,
    courses: 15,
    students: 5200,
    avatar: generateAvatar(64, '#4F46E5')
  },
  {
    name: 'Анна Смирнова',
    role: 'Lead UX/UI Designer',
    rating: 4.8,
    courses: 8,
    students: 3100,
    avatar: generateAvatar(64, '#EC4899')
  },
  {
    name: 'Михаил Петров',
    role: 'Data Science Expert',
    rating: 4.9,
    courses: 12,
    students: 4700,
    avatar: generateAvatar(64, '#059669')
  },
  {
    name: 'Елена Волкова',
    role: 'Digital Marketing Specialist',
    rating: 4.7,
    courses: 6,
    students: 2300,
    avatar: generateAvatar(64, '#F97316')
  }
]

export const successStories = [
  {
    name: 'Алексей Козлов',
    role: 'Junior → Senior Developer',
    story: 'Благодаря курсам по React и Node.js смог получить повышение и увеличить зарплату в 2.5 раза!',
    course: 'Fullstack разработка',
    timeAgo: '6 месяцев назад',
    avatar: generateAvatar(48, '#10B981')
  },
  {
    name: 'Ольга Кузнецова',
    role: 'Маркетолог → Data Analyst',
    story: 'Сменила профессию с помощью курса Data Science. Теперь работаю аналитиком в IT-компании!',
    course: 'Data Science',
    timeAgo: '4 месяца назад',
    avatar: generateAvatar(48, '#8B5CF6')
  },
  {
    name: 'Игорь Сидоров',
    role: 'Студент → Indie Developer',
    story: 'Изучил Unity и создал свою первую игру, которая попала в топ Steam! Спасибо за качественные материалы!',
    course: 'Game Development',
    timeAgo: '2 месяца назад',
    avatar: generateAvatar(48, '#F59E0B')
  }
]

export const allCoursesData = [
  {
    id: '7',
    title: 'Python для начинающих',
    description: 'Изучите основы программирования на Python',
    instructor: 'Алексей Козлов',
    price: 7990,
    category: 'Программирование',
    level: 'beginner' as const,
    rating: 4.6,
    students: 3247,
    duration: '6 недель',
    lessons: 45,
    thumbnail: generateGradientThumbnail(264, 160, '#10B981', '#059669'),
    status: 'popular' as const
  },
  {
    id: '8',
    title: 'Цифровой маркетинг',
    description: 'Комплексный курс по интернет-маркетингу',
    instructor: 'Елена Волкова',
    price: 11990,
    category: 'Маркетинг',
    level: 'intermediate' as const,
    rating: 4.8,
    students: 1892,
    duration: '8 недель',
    lessons: 32,
    thumbnail: generateGradientThumbnail(264, 160, '#3B82F6', '#1D4ED8'),
    status: 'new' as const
  },
  {
    id: '9',
    title: 'Разработка мобильных приложений',
    description: 'iOS и Android разработка',
    instructor: 'Игорь Сидоров',
    price: 13993,
    category: 'Программирование',
    level: 'advanced' as const,
    rating: 4.7,
    students: 756,
    duration: '10 недель',
    lessons: 78,
    thumbnail: generateGradientThumbnail(264, 160, '#8B5CF6', '#7C3AED'),
    status: 'discount' as const
  },
  {
    id: '10',
    title: 'Основы блокчейн',
    description: 'Изучите технологию блокчейн и криптовалюты',
    instructor: 'Максим Орлов',
    price: 15990,
    category: 'Данные',
    level: 'intermediate' as const,
    rating: 4.5,
    students: 543,
    duration: '4 недели',
    lessons: 24,
    thumbnail: generateGradientThumbnail(264, 160, '#F59E0B', '#D97706'),
    status: 'popular' as const
  },
  {
    id: '11',
    title: 'Кибербезопасность',
    description: 'Защита информации и этичный хакинг',
    instructor: 'Ольга Кузнецова',
    price: 18990,
    category: 'Безопасность',
    level: 'advanced' as const,
    rating: 4.9,
    students: 432,
    duration: '12 недель',
    lessons: 65,
    thumbnail: generateGradientThumbnail(264, 160, '#EF4444', '#DC2626'),
    status: 'new' as const
  },
  {
    id: '12',
    title: 'Искусственный интеллект',
    description: 'Машинное обучение и нейронные сети',
    instructor: 'Виктория Попова',
    price: 22990,
    category: 'Данные',
    level: 'advanced' as const,
    rating: 4.8,
    students: 678,
    duration: '16 недель',
    lessons: 89,
    thumbnail: generateGradientThumbnail(264, 160, '#06B6D4', '#0891B2'),
    status: 'popular' as const
  },
  {
    id: '13',
    title: 'Облачные технологии',
    description: 'AWS, Azure, Google Cloud Platform',
    instructor: 'Сергей Морозов',
    price: 14990,
    category: 'DevOps',
    level: 'intermediate' as const,
    rating: 4.6,
    students: 892,
    duration: '8 недель',
    lessons: 41,
    thumbnail: generateGradientThumbnail(264, 160, '#84CC16', '#65A30D'),
    status: 'new' as const
  },
  {
    id: '14',
    title: 'Разработка игр на Unity',
    description: 'Создание 2D и 3D игр на Unity',
    instructor: 'Артем Лебедев',
    price: 16990,
    category: 'Программирование',
    level: 'intermediate' as const,
    rating: 4.7,
    students: 1245,
    duration: '14 недель',
    lessons: 67,
    thumbnail: generateGradientThumbnail(264, 160, '#EC4899', '#DB2777'),
    status: 'popular' as const
  }
]
