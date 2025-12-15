/**
 * Validation middleware for API requests
 */

const Joi = require('joi');
const { logger } = require('../utils/logger');

// Validation schema for narration request
const narrationRequestSchema = Joi.object({
  title: Joi.string().min(1).max(200).required()
    .messages({
      'string.empty': 'Title cannot be empty',
      'string.max': 'Title cannot exceed 200 characters',
      'any.required': 'Title is required'
    }),
  
  scriptType: Joi.string().valid('story', 'howTo', 'whyWhat', 'review').required()
    .messages({
      'any.only': 'Script type must be one of: story, howTo, whyWhat, review',
      'any.required': 'Script type is required'
    }),
  
  options: Joi.object({
    tone: Joi.string().valid('investigative', 'casual', 'formal').default('investigative'),
    length: Joi.string().valid('short', 'medium', 'long').default('medium'),
    focus: Joi.string().max(100).optional()
  }).optional()
});

/**
 * Validate narration request
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
function validateNarrationRequest(req, res, next) {
  const { error, value } = narrationRequestSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    const errorMessages = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }));

    logger.warn('Validation failed', { 
      errors: errorMessages, 
      body: req.body 
    });

    return res.status(400).json({
      error: 'Validation failed',
      details: errorMessages
    });
  }

  // Replace request body with validated and sanitized value
  req.body = value;
  next();
}

module.exports = {
  validateNarrationRequest
};
