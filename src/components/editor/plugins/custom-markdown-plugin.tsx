import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin';
import type { JSX } from 'react';

import { TRANSFORMERS } from '@lexical/markdown';

export default function CustomMarkdownPlugin(): JSX.Element {
    return <MarkdownShortcutPlugin transformers={TRANSFORMERS} />;
}
