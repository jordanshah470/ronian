/**
 * Tests for prompt template construction
 */

const promptTemplates = require('../src/templates/prompts');

describe('Prompt Templates', () => {
  
  test('should have all required script types', () => {
    const expectedTypes = ['story', 'howTo', 'whyWhat', 'review'];
    
    expectedTypes.forEach(type => {
      expect(promptTemplates).toHaveProperty(type);
      expect(typeof promptTemplates[type]).toBe('string');
      expect(promptTemplates[type].length).toBeGreaterThan(0);
    });
  });

  test('should contain investigative tone keywords in all templates', () => {
    const investigativeKeywords = [
      'investigative', 'curiosity', 'analytical', 'emotionally'
    ];

    Object.values(promptTemplates).forEach(template => {
      investigativeKeywords.forEach(keyword => {
        expect(template.toLowerCase()).toContain(keyword.toLowerCase());
      });
    });
  });

  test('should contain placeholder variables for title and scriptType', () => {
    Object.values(promptTemplates).forEach(template => {
      expect(template).toContain('{title}');
      expect(template).toContain('{scriptType}');
    });
  });

  test('Story template should emphasize narrative and storytelling', () => {
    const storyTemplate = promptTemplates.story;
    
    expect(storyTemplate).toContain('narrative');
    expect(storyTemplate).toContain('Hook:');
    expect(storyTemplate).toContain('Build tension:');
    expect(storyTemplate).toContain('Climactic revelation:');
    expect(storyTemplate).toContain('Satisfying conclusion:');
  });

  test('HowTo template should emphasize methodology and process', () => {
    const howToTemplate = promptTemplates.howTo;
    
    expect(howToTemplate).toContain('Mystery setup:');
    expect(howToTemplate).toContain('Evidence gathering:');
    expect(howToTemplate).toContain('Revealing methodology:');
    expect(howToTemplate).toContain('Resolution:');
  });

  test('WhyWhat template should emphasize analysis and investigation', () => {
    const whyWhatTemplate = promptTemplates.whyWhat;
    
    expect(whyWhatTemplate).toContain('The question:');
    expect(whyWhatTemplate).toContain('Investigation:');
    expect(whyWhatTemplate).toContain('Revelation:');
    expect(whyWhatTemplate).toContain('Implications:');
  });

  test('Review template should emphasize evaluation and critique', () => {
    const reviewTemplate = promptTemplates.review;
    
    expect(reviewTemplate).toContain('The hook:');
    expect(reviewTemplate).toContain('Evidence gathering:');
    expect(reviewTemplate).toContain('Expert judgment:');
    expect(reviewTemplate).toContain('Verdict:');
  });

  test('should format placeholders correctly', () => {
    const title = 'Test Title';
    const scriptType = 'story';
    const template = promptTemplates.story;
    
    const formatted = template
      .replace(/{title}/g, title)
      .replace(/{scriptType}/g, scriptType);
    
    expect(formatted).toContain(title);
    expect(formatted).toContain(scriptType);
    expect(formatted).not.toContain('{title}');
    expect(formatted).not.toContain('{scriptType}');
  });

  test('should have appropriate word count estimates', () => {
    const templates = {
      story: promptTemplates.story,
      howTo: promptTemplates.howTo,
      whyWhat: promptTemplates.whyWhat,
      review: promptTemplates.review
    };

    // Check that templates mention appropriate word counts
    expect(templates.story).toMatch(/300-500 words/);
    expect(templates.howTo).toMatch(/400-600 words/);
    expect(templates.whyWhat).toMatch(/350-550 words/);
    expect(templates.review).toMatch(/300-500 words/);
  });

});
