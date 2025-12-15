/**
 * Tests for API endpoints
 */

const request = require('supertest');
const app = require('../src/index');

describe('Narration API Endpoints', () => {

  describe('POST /api/v1/narration', () => {
    test('should generate story narration successfully', async () => {
      const requestData = {
        title: 'The Mystery of the Lost Artifact',
        scriptType: 'story'
      };

      const response = await request(app)
        .post('/api/v1/narration')
        .send(requestData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('script');
      expect(response.body.data).toHaveProperty('metadata');
      expect(response.body.data.script.length).toBeGreaterThan(0);
      expect(response.body.data.metadata.provider).toBeDefined();
      expect(response.body.data.metadata.wordCount).toBeGreaterThan(0);
      expect(response.body.data.metadata.generatedAt).toBeDefined();
    });

    test('should generate howTo narration successfully', async () => {
      const requestData = {
        title: 'How to Build a Treehouse',
        scriptType: 'howTo'
      };

      const response = await request(app)
        .post('/api/v1/narration')
        .send(requestData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.script).toContain('Treehouse');
    });

    test('should generate whyWhat narration successfully', async () => {
      const requestData = {
        title: 'Why Do Leaves Change Color',
        scriptType: 'whyWhat'
      };

      const response = await request(app)
        .post('/api/v1/narration')
        .send(requestData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.script).toContain('Leaves');
    });

    test('should generate review narration successfully', async () => {
      const requestData = {
        title: 'Restaurant Review: The Golden Spoon',
        scriptType: 'review'
      };

      const response = await request(app)
        .post('/api/v1/narration')
        .send(requestData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.script).toContain('Golden Spoon');
    });

    test('should return differentiated content for each script type', async () => {
      const scriptTypes = ['story', 'howTo', 'whyWhat', 'review'];
      const title = 'Test Subject';
      
      const results = [];
      
      for (const scriptType of scriptTypes) {
        const response = await request(app)
          .post('/api/v1/narration')
          .send({ title, scriptType })
          .expect(200);
        
        results.push(response.body.data);
      }

      // Verify all responses are different
      const scripts = results.map(r => r.script);
      const uniqueScripts = new Set(scripts);
      
      expect(uniqueScripts.size).toBe(4); // All should be unique
    });

    test('should validate request payload', async () => {
      // Missing title
      await request(app)
        .post('/api/v1/narration')
        .send({ scriptType: 'story' })
        .expect(400);

      // Missing scriptType
      await request(app)
        .post('/api/v1/narration')
        .send({ title: 'Test Title' })
        .expect(400);

      // Invalid scriptType
      await request(app)
        .post('/api/v1/narration')
        .send({ title: 'Test Title', scriptType: 'invalid' })
        .expect(400);

      // Empty title
      await request(app)
        .post('/api/v1/narration')
        .send({ title: '', scriptType: 'story' })
        .expect(400);
    });

    test('should handle optional options parameter', async () => {
      const requestData = {
        title: 'Advanced Topic',
        scriptType: 'story',
        options: {
          tone: 'investigative',
          length: 'medium',
          focus: 'technical aspects'
        }
      };

      const response = await request(app)
        .post('/api/v1/narration')
        .send(requestData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
    });
  });

  describe('GET /api/v1/narration/providers', () => {
    test('should return provider status', async () => {
      const response = await request(app)
        .get('/api/v1/narration/providers')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('openai');
      expect(response.body.data).toHaveProperty('anthropic');
      expect(response.body.data).toHaveProperty('huggingface');
      expect(response.body.data).toHaveProperty('currentProvider');
      expect(typeof response.body.data.openai).toBe('boolean');
      expect(typeof response.body.data.anthropic).toBe('boolean');
      expect(typeof response.body.data.huggingface).toBe('boolean');
      expect(response.body.data.currentProvider).toBeDefined();
    });
  });

  describe('GET /api/v1/narration/script-types', () => {
    test('should return available script types', async () => {
      const response = await request(app)
        .get('/api/v1/narration/script-types')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('story');
      expect(response.body.data).toHaveProperty('howTo');
      expect(response.body.data).toHaveProperty('whyWhat');
      expect(response.body.data).toHaveProperty('review');

      // Check structure of each script type
      ['story', 'howTo', 'whyWhat', 'review'].forEach(type => {
        expect(response.body.data[type]).toHaveProperty('name');
        expect(response.body.data[type]).toHaveProperty('description');
        expect(response.body.data[type]).toHaveProperty('characteristics');
        expect(Array.isArray(response.body.data[type].characteristics)).toBe(true);
      });
    });
  });

  describe('GET /health', () => {
    test('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body.status).toBe('healthy');
      expect(response.body.timestamp).toBeDefined();
      expect(response.body.uptime).toBeDefined();
      expect(response.body.environment).toBeDefined();
    });
  });

  describe('Error Handling', () => {
    test('should return 404 for non-existent endpoints', async () => {
      await request(app)
        .get('/api/v1/non-existent')
        .expect(404);
    });

    test('should handle malformed JSON', async () => {
      await request(app)
        .post('/api/v1/narration')
        .send('invalid json')
        .set('Content-Type', 'application/json')
        .expect(400);
    });
  });
});
