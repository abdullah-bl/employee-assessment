import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const employees = sqliteTable('employees', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  employeeNumber: text('employee_number').unique().notNull(),
  name: text('name'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

export const roles = sqliteTable('roles', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  nameAr: text('name_ar').notNull(),
  description: text('description').notNull(),
  category: text('category').notNull(), // 'technical', 'managerial', 'creative', 'support'
  requiredTraits: text('required_traits', { mode: 'json' }).notNull().$defaultFn(() => ({})),
  isActive: integer('is_active', { mode: 'boolean' }).notNull().$defaultFn(() => true),
});

export const questions = sqliteTable('questions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  text: text('text').notNull(),
  type: text('type').notNull(), // 'forced_choice', 'scenario', 'self_rating', 'trap'
  category: text('category').notNull(), // 'interest', 'personality', 'cognitive', 'technical', 'situational', 'credibility'
  difficulty: integer('difficulty').notNull().$defaultFn(() => 2), // 1-5
  options: text('options', { mode: 'json' }).notNull().$defaultFn(() => []),
  scoringWeights: text('scoring_weights', { mode: 'json' }).notNull().$defaultFn(() => ({})),
  nextQuestionMap: text('next_question_map', { mode: 'json' }).$defaultFn(() => null),
  isActive: integer('is_active', { mode: 'boolean' }).notNull().$defaultFn(() => true),
  orderNum: integer('order_num').notNull().$defaultFn(() => 0),
});

export const assessments = sqliteTable('assessments', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  employeeId: integer('employee_id').references(() => employees.id).notNull(),
  status: text('status').notNull().$defaultFn(() => 'in_progress'), // 'in_progress', 'completed'
  currentQuestionId: integer('current_question_id').$defaultFn(() => null),
  startedAt: integer('started_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  completedAt: integer('completed_at', { mode: 'timestamp' }).$defaultFn(() => null),
});

export const answers = sqliteTable('answers', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  assessmentId: integer('assessment_id').references(() => assessments.id).notNull(),
  questionId: integer('question_id').references(() => questions.id).notNull(),
  selectedOption: integer('selected_option').notNull(),
  responseTimeMs: integer('response_time_ms').notNull(),
  answeredAt: integer('answered_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

export const results = sqliteTable('results', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  assessmentId: integer('assessment_id').references(() => assessments.id).notNull(),
  roleScores: text('role_scores', { mode: 'json' }).notNull().$defaultFn(() => []),
  recommendedRole: text('recommended_role'),
  fitPercentage: real('fit_percentage'),
  credibilityScore: real('credibility_score'),
  strengths: text('strengths', { mode: 'json' }).$defaultFn(() => []),
  developmentAreas: text('development_areas', { mode: 'json' }).$defaultFn(() => []),
  overallNotes: text('overall_notes'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

export const adminConfig = sqliteTable('admin_config', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  accessKey: text('access_key').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});
