/**
 * MDX Component Registry
 * 
 * This file exports all custom MDX components that can be used in articles.
 * These components are automatically available in all MDX content.
 */

// Callout Components
export {
  Tip,
  Warning,
  Note,
  GoldenRule,
  KeyTakeaway,
  Example,
  Success,
} from './Callouts';

// MDX Components Map - Used by MDX processor
import {
  Tip,
  Warning,
  Note,
  GoldenRule,
  KeyTakeaway,
  Example,
  Success,
} from './Callouts';

/**
 * Components available in MDX files
 * 
 * Usage in MDX:
 * <Tip>This is a helpful tip!</Tip>
 * <Warning>Be careful about this.</Warning>
 * <Note>Important information here.</Note>
 * <GoldenRule>Always do this.</GoldenRule>
 * <KeyTakeaway>Remember this key point.</KeyTakeaway>
 * <Example>Here's how it works...</Example>
 * <Success>You did it!</Success>
 */
export const mdxComponents = {
  Tip,
  Warning,
  Note,
  GoldenRule,
  KeyTakeaway,
  Example,
  Success,
};

export default mdxComponents;
