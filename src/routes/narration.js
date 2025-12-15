/**
 * Narration API routes
 */

const express = require('express');
const router = express.Router();
const llmService = require('../services/llmService');
const promptTemplates = require('../templates/prompts');
const { validateNarrationRequest } = require('../middleware/validation');
const { logger } = require('../utils/logger');

/**
 * POST /api/v1/narration
 * Generate narration script from title and script type
 */
router.post('/', validateNarrationRequest, async (req, res) => {
  try {
    const { title, scriptType, options = {} } = req.body;
    
    logger.info('Generating narration', { title, scriptType, options });

    // Get the appropriate prompt template
    const template = promptTemplates[scriptType];
    if (!template) {
      return res.status(400).json({
        error: 'Invalid script type',
        validTypes: Object.keys(promptTemplates)
      });
    }

    // Format the prompt with the title and script type
    const formattedPrompt = template
      .replace(/{title}/g, title)
      .replace(/{scriptType}/g, scriptType);

    // Generate the narration using LLM service
    const result = await llmService.generateNarration(formattedPrompt, options);

    logger.info('Narration generated successfully', { 
      title, 
      scriptType, 
      provider: result.metadata.provider,
      wordCount: result.metadata.wordCount
    });

    res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    logger.error('Error generating narration:', error);
    
    res.status(500).json({
      success: false,
      error: 'Failed to generate narration',
      message: error.message
    });
  }
});

/**
 * GET /api/v1/narration/providers
 * Get status of LLM providers
 */
router.get('/providers', (req, res) => {
  try {
    const providerStatus = llmService.getProviderStatus();
    
    res.status(200).json({
      success: true,
      data: providerStatus
    });
  } catch (error) {
    logger.error('Error getting provider status:', error);
    
    res.status(500).json({
      success: false,
      error: 'Failed to get provider status'
    });
  }
});

/**
 * GET /api/v1/narration/script-types
 * Get available script types
 */
router.get('/script-types', (req, res) => {
  try {
    const scriptTypes = {
      story: {
        name: 'Story',
        description: 'Curiosity-driven investigative narrative',
        characteristics: ['narrative', 'analytical', 'emotionally gripping']
      },
      howTo: {
        name: 'How-To',
        description: 'Investigative process breakdown and methodology',
        characteristics: ['instructive', 'analytical', 'problem-solving']
      },
      whyWhat: {
        name: 'Why/What',
        description: 'Analytical exploration of causes and implications',
        characteristics: ['analytical', 'investigative', 'explanatory']
      },
      review: {
        name: 'Review',
        description: 'Investigative evaluation and critical analysis',
        characteristics: ['evaluative', 'analytical', 'critical']
      }
    };

    res.status(200).json({
      success: true,
      data: scriptTypes
    });
  } catch (error) {
    logger.error('Error getting script types:', error);
    
    res.status(500).json({
      success: false,
      error: 'Failed to get script types'
    });
  }
});

module.exports = router;
