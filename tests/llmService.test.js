/**
 * Tests for LLM Service response shaping
 */

const llmService = require('../src/services/llmService');

describe('LLM Service', () => {
  
  beforeEach(() => {
    // llmService is a singleton, no need to create new instance
  });

  describe('Provider Selection', () => {
    test('should select stub when no API keys are available', () => {
      const originalEnv = {
        openai: process.env.OPENAI_API_KEY,
        anthropic: process.env.ANTHROPIC_API_KEY,
        huggingface: process.env.HUGGINGFACE_API_KEY
      };
      
      // Clear all API keys
      delete process.env.OPENAI_API_KEY;
      delete process.env.ANTHROPIC_API_KEY;
      delete process.env.HUGGINGFACE_API_KEY;
      
      const provider = llmService.selectProvider();
      
      expect(provider).toBe('stub');
      
      // Restore environment variables
      if (originalEnv.openai) process.env.OPENAI_API_KEY = originalEnv.openai;
      if (originalEnv.anthropic) process.env.ANTHROPIC_API_KEY = originalEnv.anthropic;
      if (originalEnv.huggingface) process.env.HUGGINGFACE_API_KEY = originalEnv.huggingface;
    });

    test('should prefer OpenAI when available', () => {
      const originalEnv = process.env.OPENAI_API_KEY;
      process.env.OPENAI_API_KEY = 'test-openai-key';
      
      const provider = llmService.selectProvider();
      
      expect(provider).toBe('openai');
      
      // Restore environment variable
      if (originalEnv) {
        process.env.OPENAI_API_KEY = originalEnv;
      } else {
        delete process.env.OPENAI_API_KEY;
      }
    });

    test('should prefer Anthropic when OpenAI is not available but Anthropic is', () => {
      const originalEnv = {
        openai: process.env.OPENAI_API_KEY,
        anthropic: process.env.ANTHROPIC_API_KEY
      };
      
      // Clear OpenAI but set Anthropic
      delete process.env.OPENAI_API_KEY;
      process.env.ANTHROPIC_API_KEY = 'test-anthropic-key';
      
      const provider = llmService.selectProvider();
      
      expect(provider).toBe('anthropic');
      
      // Restore environment variables
      if (originalEnv.openai) {
        process.env.OPENAI_API_KEY = originalEnv.openai;
      } else {
        delete process.env.OPENAI_API_KEY;
      }
      if (originalEnv.anthropic) {
        process.env.ANTHROPIC_API_KEY = originalEnv.anthropic;
      }
    });
  });

  describe('Response Formatting', () => {
    test('should format response with correct metadata', () => {
      const mockContent = 'This is a test narration content with multiple words.';
      const provider = 'test-provider';
      
      const response = llmService.formatResponse(provider, mockContent);
      
      expect(response).toHaveProperty('script');
      expect(response).toHaveProperty('metadata');
      expect(response.script).toBe(mockContent);
      expect(response.metadata.provider).toBe(provider);
      expect(response.metadata.generatedAt).toBeDefined();
      expect(response.metadata.wordCount).toBeGreaterThan(0);
      expect(response.metadata.charCount).toBe(mockContent.length);
      expect(response.metadata.version).toBe('1.0.0');
    });

    test('should count words correctly', () => {
      const content = 'One two three four five';
      const response = llmService.formatResponse('test', content);
      
      expect(response.metadata.wordCount).toBe(5);
    });

    test('should handle empty content gracefully', () => {
      const response = llmService.formatResponse('test', '');
      
      expect(response.metadata.wordCount).toBe(0);
      expect(response.metadata.charCount).toBe(0);
    });
  });

  describe('Stub Content Generation', () => {
    test('should generate different content for different script types', async () => {
      const storyPrompt = 'Write a story script';
      const howToPrompt = 'Write a howTo script';
      const whyWhatPrompt = 'Write a whyWhat script';
      const reviewPrompt = 'Write a review script';
      
      const storyContent = llmService.generateStubContent(storyPrompt);
      const howToContent = llmService.generateStubContent(howToPrompt);
      const whyWhatContent = llmService.generateStubContent(whyWhatPrompt);
      const reviewContent = llmService.generateStubContent(reviewPrompt);
      
      // All content should be different
      expect(storyContent).not.toBe(howToContent);
      expect(storyContent).not.toBe(whyWhatContent);
      expect(storyContent).not.toBe(reviewContent);
      expect(howToContent).not.toBe(whyWhatContent);
      expect(howToContent).not.toBe(reviewContent);
      expect(whyWhatContent).not.toBe(reviewContent);
      
      // All should be substantial
      expect(storyContent.length).toBeGreaterThan(100);
      expect(howToContent.length).toBeGreaterThan(100);
      expect(whyWhatContent.length).toBeGreaterThan(100);
      expect(reviewContent.length).toBeGreaterThan(100);
    });

    test('should include investigative tone indicators', async () => {
      const content = llmService.generateStubContent('Write a story script');
      
      const investigativeWords = ['investigate', 'evidence', 'truth', 'analysis', 'discover'];
      const contentLower = content.toLowerCase();
      
      // Should contain at least some investigative language
      expect(investigativeWords.some(word => contentLower.includes(word))).toBe(true);
    });
  });

  describe('Provider Status', () => {
    test('should return correct provider status', () => {
      const originalEnv = process.env.OPENAI_API_KEY;
      process.env.OPENAI_API_KEY = 'test-key';
      
      const status = llmService.getProviderStatus();
      
      expect(status).toHaveProperty('openai');
      expect(status).toHaveProperty('anthropic');
      expect(status).toHaveProperty('huggingface');
      expect(status).toHaveProperty('currentProvider');
      expect(status.openai).toBe(true);
      expect(status.anthropic).toBe(false);
      expect(status.huggingface).toBe(false);
      expect(status.currentProvider).toBe('openai');
      
      // Restore environment variable
      if (originalEnv) {
        process.env.OPENAI_API_KEY = originalEnv;
      } else {
        delete process.env.OPENAI_API_KEY;
      }
    });
  });

  describe('Error Handling', () => {
    test('should handle missing API keys gracefully', async () => {
      // Clear all API keys
      const originalEnv = {
        openai: process.env.OPENAI_API_KEY,
        anthropic: process.env.ANTHROPIC_API_KEY,
        huggingface: process.env.HUGGINGFACE_API_KEY
      };
      
      delete process.env.OPENAI_API_KEY;
      delete process.env.ANTHROPIC_API_KEY;
      delete process.env.HUGGINGFACE_API_KEY;
      
      const result = await llmService.generateNarration('Test prompt');
      
      expect(result).toHaveProperty('script');
      expect(result).toHaveProperty('metadata');
      expect(result.script.length).toBeGreaterThan(0);
      expect(result.metadata.provider).toBe('stub-generator-v1');
      
      // Restore environment variables
      Object.keys(originalEnv).forEach(key => {
        if (originalEnv[key]) {
          process.env[`${key.toUpperCase()}_API_KEY`] = originalEnv[key];
        }
      });
    });
  });

  describe('Full Generation Workflow', () => {
    test('should complete full generation workflow', async () => {
      const testPrompt = 'Write a story about mysterious events in a small town';
      
      const result = await llmService.generateNarration(testPrompt);
      
      expect(result).toHaveProperty('script');
      expect(result).toHaveProperty('metadata');
      expect(typeof result.script).toBe('string');
      expect(result.script.length).toBeGreaterThan(0);
      expect(result.metadata.provider).toBeDefined();
      expect(result.metadata.generatedAt).toBeDefined();
      expect(result.metadata.wordCount).toBeGreaterThan(0);
    });

    test('should handle options parameter', async () => {
      const testPrompt = 'Write a story about mysterious events';
      const options = { tone: 'casual', length: 'short' };
      
      const result = await llmService.generateNarration(testPrompt, options);
      
      expect(result).toHaveProperty('script');
      expect(result).toHaveProperty('metadata');
      expect(result.metadata.provider).toBeDefined();
    });
  });
});
