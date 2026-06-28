import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import type { Config } from '@inkeep/open-knowledge-core';
import { cleanup, render } from '@testing-library/react';
import { useApplyConfigTypography } from './use-apply-config-typography';

type Typography = NonNullable<NonNullable<Config['appearance']>['typography']>;

function ConfigTypographyHarness({ typography }: { typography?: unknown }) {
  useApplyConfigTypography(typography as Typography | undefined);
  return null;
}

describe('useApplyConfigTypography', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.okTypographyFontFamily;
    delete document.documentElement.dataset.okTypographyFontSize;
  });

  afterEach(() => {
    cleanup();
    delete document.documentElement.dataset.okTypographyFontFamily;
    delete document.documentElement.dataset.okTypographyFontSize;
  });

  test('applies default document typography while config is loading', () => {
    render(<ConfigTypographyHarness />);

    expect(document.documentElement.dataset.okTypographyFontFamily).toBe('sans');
    expect(document.documentElement.dataset.okTypographyFontSize).toBe('medium');
  });

  test('applies and updates document typography preferences', () => {
    const view = render(
      <ConfigTypographyHarness typography={{ fontFamily: 'serif', fontSize: 'large' }} />,
    );

    expect(document.documentElement.dataset.okTypographyFontFamily).toBe('serif');
    expect(document.documentElement.dataset.okTypographyFontSize).toBe('large');

    view.rerender(
      <ConfigTypographyHarness typography={{ fontFamily: 'mono', fontSize: 'extra-large' }} />,
    );

    expect(document.documentElement.dataset.okTypographyFontFamily).toBe('mono');
    expect(document.documentElement.dataset.okTypographyFontSize).toBe('extra-large');
  });

  test('normalizes unexpected values to defaults', () => {
    render(<ConfigTypographyHarness typography={{ fontFamily: 'display', fontSize: 'huge' }} />);

    expect(document.documentElement.dataset.okTypographyFontFamily).toBe('sans');
    expect(document.documentElement.dataset.okTypographyFontSize).toBe('medium');
  });
});
