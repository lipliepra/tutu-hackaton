import {
    render,
    screen,
} from '@testing-library/react';

import {
    TextPatterns,
    TextTags,
} from '../../../enums/common';
import { Typography } from '../index';
import {
    TYPOGRAPHY_CHILDREN_TEXT,
    TYPOGRAPHY_CLASS_NAME,
    TYPOGRAPHY_DATA_TEST_ID,
    TYPOGRAPHY_TEST_ID,
} from './stubs';

describe('Тесты на компонент Typography /', () => {
    test('Вывод компонента с пропом children', () => {
        render(<Typography>{TYPOGRAPHY_CHILDREN_TEXT}</Typography>);

        expect(screen.getByText(TYPOGRAPHY_CHILDREN_TEXT)).toBeVisible();
    });

    test('Вывод компонента без пропа children', () => {
        const { container } = render(<Typography />);

        expect(container.firstChild).toBeNull();
    });

    test('Вывод компонента с пропом dataTestId', () => {
        render(<Typography dataTestId={TYPOGRAPHY_DATA_TEST_ID}>{TYPOGRAPHY_CHILDREN_TEXT}</Typography>);

        expect(screen.getByTestId(TYPOGRAPHY_TEST_ID)).toBeInTheDocument();
    });

    test('Вывод компонента без пропа dataTestId', () => {
        render(<Typography>{TYPOGRAPHY_CHILDREN_TEXT}</Typography>);

        expect(screen.queryByTestId(TYPOGRAPHY_TEST_ID)).not.toBeInTheDocument();
    });

    test('Вывод компонента с пропом tagName по умолчанию', () => {
        render(<Typography dataTestId={TYPOGRAPHY_DATA_TEST_ID}>{TYPOGRAPHY_CHILDREN_TEXT}</Typography>);

        expect(screen.getByTestId(TYPOGRAPHY_TEST_ID).tagName).toBe('DIV');
    });

    test('Вывод компонента с пропом tagName span', () => {
        render(
            <Typography
                dataTestId={TYPOGRAPHY_DATA_TEST_ID}
                tagName={TextTags.Span}
            >
                {TYPOGRAPHY_CHILDREN_TEXT}
            </Typography>,
        );

        expect(screen.getByTestId(TYPOGRAPHY_TEST_ID).tagName).toBe('SPAN');
    });

    test('Вывод компонента с пропом tagName heading1', () => {
        render(
            <Typography
                dataTestId={TYPOGRAPHY_DATA_TEST_ID}
                tagName={TextTags.Heading1}
            >
                {TYPOGRAPHY_CHILDREN_TEXT}
            </Typography>,
        );

        const heading = screen.getByRole('heading', {
            level: 1,
            name: TYPOGRAPHY_CHILDREN_TEXT,
        });

        expect(heading).toHaveAttribute('data-test-id', TYPOGRAPHY_TEST_ID);
        expect(heading).toHaveClass('tutu-text-primary');
    });

    test('Вывод компонента с пропом tagName paragraph', () => {
        render(
            <Typography
                dataTestId={TYPOGRAPHY_DATA_TEST_ID}
                tagName={TextTags.Paragraph}
            >
                {TYPOGRAPHY_CHILDREN_TEXT}
            </Typography>,
        );

        expect(screen.getByTestId(TYPOGRAPHY_TEST_ID).tagName).toBe('P');
    });

    test('Вывод компонента с пропом pattern по умолчанию', () => {
        render(<Typography dataTestId={TYPOGRAPHY_DATA_TEST_ID}>{TYPOGRAPHY_CHILDREN_TEXT}</Typography>);

        expect(screen.getByTestId(TYPOGRAPHY_TEST_ID)).toHaveClass('tutu-text-primary');
    });

    test('Вывод компонента с пропом pattern H2', () => {
        render(
            <Typography
                dataTestId={TYPOGRAPHY_DATA_TEST_ID}
                pattern={TextPatterns.H2}
            >
                {TYPOGRAPHY_CHILDREN_TEXT}
            </Typography>,
        );

        const text = screen.getByTestId(TYPOGRAPHY_TEST_ID);

        expect(text).toHaveClass('tutu-text-h2');
        expect(text.tagName).toBe('DIV');
    });

    test('Вывод компонента с пропом pattern Inherit', () => {
        render(
            <Typography
                dataTestId={TYPOGRAPHY_DATA_TEST_ID}
                pattern={TextPatterns.Inherit}
            >
                {TYPOGRAPHY_CHILDREN_TEXT}
            </Typography>,
        );

        expect(screen.getByTestId(TYPOGRAPHY_TEST_ID)).not.toHaveClass('tutu-text-primary');
    });

    test('Вывод компонента с пропом className', () => {
        render(
            <Typography
                className={TYPOGRAPHY_CLASS_NAME}
                dataTestId={TYPOGRAPHY_DATA_TEST_ID}
            >
                {TYPOGRAPHY_CHILDREN_TEXT}
            </Typography>,
        );

        expect(screen.getByTestId(TYPOGRAPHY_TEST_ID)).toHaveClass(TYPOGRAPHY_CLASS_NAME);
        expect(screen.getByTestId(TYPOGRAPHY_TEST_ID)).toHaveClass('tutu-text-primary');
    });
});
