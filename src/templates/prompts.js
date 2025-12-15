/**
 * Prompt templates for different script types
 * Each template emphasizes curiosity-driven, analytical, emotionally gripping tone
 */

const promptTemplates = {
  story: `You are an investigative journalist crafting a compelling narrative. 
Write an engaging {scriptType} script titled "{title}" that:

**Style Requirements:**
- Curiosity-driven: Pose intriguing questions that keep the audience wanting more
- Analytical: Break down complex topics with clear reasoning and evidence
- Emotionally gripping: Use vivid storytelling techniques that create emotional connection
- Investigative approach: Uncover hidden truths and present them dramatically

**Structure:**
- Hook: Open with a compelling question or scenario
- Build tension: Gradually reveal information to maintain engagement
- Climactic revelation: Present the key insight or discovery
- Satisfying conclusion: Tie everything together with meaning

**Tone:** Conversational yet authoritative, like you're sharing a fascinating secret

Generate approximately 300-500 words of high-quality investigative narration.`

  ,

  howTo: `You are an expert investigator breaking down a complex process. 
Create a comprehensive {scriptType} script for "{title}" that:

**Style Requirements:**
- Curiosity-driven: Explain why each step matters and what happens if skipped
- Analytical: Provide clear reasoning for each action and decision point
- Emotionally gripping: Frame challenges as obstacles overcome and expertise gained
- Investigative approach: Dig into the "why" behind each technique

**Structure:**
- Mystery setup: Present the problem/goal as something worth solving
- Evidence gathering: Break down the process into logical steps
- Revealing methodology: Explain the reasoning behind each approach
- Resolution: Show how the pieces fit together for success

**Tone:** Mentor-like, sharing hard-won wisdom and insider knowledge

Generate approximately 400-600 words of investigative guidance.`

  ,

  whyWhat: `You are a forensic analyst exploring cause and effect. 
Develop an insightful {scriptType} script about "{title}" that:

**Style Requirements:**
- Curiosity-driven: Lead with "Why does this matter?" and "What does this reveal?"
- Analytical: Examine root causes, underlying mechanisms, and broader implications
- Emotionally gripping: Connect abstract concepts to human impact and real consequences
- Investigative approach: Uncover the deeper story behind surface-level facts

**Structure:**
- The question: Frame the central mystery or puzzle
- Investigation: Gather and analyze relevant evidence/facts
- Revelation: Uncover the underlying mechanism or truth
- Implications: Explore what this means for understanding the bigger picture

**Tone:** Thoughtful investigator sharing breakthrough insights

Generate approximately 350-550 words of analytical investigation.`

  ,

  review: `You are a cultural critic with investigative instincts. 
Craft a detailed {scriptType} script evaluating "{title}" that:

**Style Requirements:**
- Curiosity-driven: Examine what makes this worth evaluating and what secrets it holds
- Analytical: Break down components, techniques, and overall effectiveness
- Emotionally gripping: Share genuine reactions and the impact of experiencing it
- Investigative approach: Uncover what really works, what doesn't, and why

**Structure:**
- The hook: What makes this worth investigating?
- Evidence gathering: Detailed analysis of key elements
- Expert judgment: Informed evaluation based on criteria
- Verdict: Clear conclusion with supporting reasoning

**Tone:** Knowledgeable guide helping others make informed decisions

Generate approximately 300-500 words of investigative critique.`
};

module.exports = promptTemplates;
