// Скрипт инициализации PocketBase для LMS
// Запустите в браузере консоли админ панели PocketBase

const pb = new PocketBase('http://localhost:8090')

// Создание коллекции пользователей
await pb.collections.create({
  name: 'users',
  type: 'base',
  schema: [
    {
      name: 'email',
      type: 'email',
      required: true,
      options: {
        exceptDomains: [],
        onlyDomains: []
      }
    },
    {
      name: 'name',
      type: 'text',
      required: true
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      options: {
        values: ['admin', 'teacher', 'student']
      }
    },
    {
      name: 'avatar',
      type: 'file',
      options: {
        maxSize: 5242880, // 5MB
        mimeTypes: ['image/jpeg', 'image/png', 'image/gif']
      }
    }
  ],
  indexes: [
    {
      name: 'idx_users_email',
      unique: true,
      fields: ['email']
    }
  ]
})

// Создание коллекции курсов
await pb.collections.create({
  name: 'courses',
  type: 'base',
  schema: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'description',
      type: 'text',
      required: true
    },
    {
      name: 'instructor',
      type: 'text',
      required: true
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      options: {
        min: 0
      }
    },
    {
      name: 'category',
      type: 'text',
      required: true
    },
    {
      name: 'level',
      type: 'select',
      required: true,
      options: {
        values: ['beginner', 'intermediate', 'advanced']
      }
    },
    {
      name: 'thumbnail',
      type: 'file',
      options: {
        maxSize: 5242880,
        mimeTypes: ['image/jpeg', 'image/png', 'image/gif']
      }
    }
  ]
})

// Создание коллекции уроков
await pb.collections.create({
  name: 'lessons',
  type: 'base',
  schema: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'content',
      type: 'text',
      required: true
    },
    {
      name: 'course',
      type: 'relation',
      required: true,
      options: {
        collectionId: 'courses',
        cascadeDelete: true,
        maxSelect: 1
      }
    },
    {
      name: 'order',
      type: 'number',
      required: true
    },
    {
      name: 'videoUrl',
      type: 'url'
    },
    {
      name: 'duration',
      type: 'number' // в минутах
    }
  ],
  indexes: [
    {
      name: 'idx_lessons_course_order',
      fields: ['course', 'order']
    }
  ]
})

// Создание коллекции записей на курсы
await pb.collections.create({
  name: 'enrollments',
  type: 'base',
  schema: [
    {
      name: 'user',
      type: 'relation',
      required: true,
      options: {
        collectionId: 'users',
        cascadeDelete: true,
        maxSelect: 1
      }
    },
    {
      name: 'course',
      type: 'relation',
      required: true,
      options: {
        collectionId: 'courses',
        cascadeDelete: true,
        maxSelect: 1
      }
    },
    {
      name: 'progress',
      type: 'number',
      required: true,
      options: {
        min: 0,
        max: 100
      }
    },
    {
      name: 'completed',
      type: 'bool',
      required: true
    },
    {
      name: 'enrolledAt',
      type: 'date',
      required: true
    }
  ],
  indexes: [
    {
      name: 'idx_enrollments_user_course',
      unique: true,
      fields: ['user', 'course']
    }
  ]
})

console.log('✅ Коллекции LMS успешно созданы!')
