import type { SectionKey, UnitMeta } from '../types';

export const UNITS: UnitMeta[] = [
  {
    id: 1,
    sectionKey: 'unit-1',
    code: 'UNIT 01',
    title: 'Pointers, Arrays and Structures',
    shortTitle: 'Pointers & Structures',
    description:
      'Primitive vs non-primitive types, pointer arithmetic, 2D arrays, structures, unions, dynamic memory (malloc/calloc/free), and sparse polynomials.',
    topics: ['Pointers', 'Arrays', 'Structures & Unions', 'Dynamic Memory', 'Polynomials'],
    questionCount: 30,
  },
  {
    id: 2,
    sectionKey: 'unit-2',
    code: 'UNIT 02',
    title: 'Linear Data Structures – Stacks',
    shortTitle: 'Stacks & Recursion',
    description:
      'LIFO semantics, array stack representation, overflow/underflow, infix-to-postfix conversion, postfix evaluation, and recursive call stacks.',
    topics: ['LIFO Operations', 'Infix to Postfix', 'Postfix Evaluation', 'Recursion', 'Tower of Hanoi'],
    questionCount: 30,
  },
  {
    id: 3,
    sectionKey: 'unit-3',
    code: 'UNIT 03',
    title: 'Linear Data Structures – Queues',
    shortTitle: 'Queues & Singly Lists',
    description:
      'FIFO queues, linear vs circular queues, priority queues, double-ended queues, and foundational singly linked list operations.',
    topics: ['Linear Queue', 'Circular Queue', 'Priority Queue', 'Dequeue', 'Singly Linked List'],
    questionCount: 30,
  },
  {
    id: 4,
    sectionKey: 'unit-4',
    code: 'UNIT 04',
    title: 'Linked Lists and Trees',
    shortTitle: 'Doubly Lists & Trees',
    description:
      'Circular & doubly linked lists, binary tree properties, array vs linked representation, tree traversals, and threaded binary trees.',
    topics: ['Doubly Linked List', 'Circular Lists', 'Binary Trees', 'Traversals', 'Threaded Trees'],
    questionCount: 30,
  },
  {
    id: 5,
    sectionKey: 'unit-5',
    code: 'UNIT 05',
    title: 'Binary Search Tree, Expression Tree, Graphs and Hashing',
    shortTitle: 'BST, Graphs & Hashing',
    description:
      'BST search, insertion and deletion, expression trees, directed/undirected graphs, adjacency representations, and hash collision resolution.',
    topics: ['Binary Search Tree', 'Expression Trees', 'Graphs', 'Hashing', 'Linear Probing'],
    questionCount: 30,
  },
];

export const MIXED_META = {
  sectionKey: 'mixed' as SectionKey,
  code: 'MIXED · 20',
  title: 'Mixed Practice Assessment',
  shortTitle: 'Stratified 20-MCQ',
  description:
    'A balanced 20-question assessment drawing exactly 4 random questions from each of the 5 units, shuffled into a unified order.',
  questionCount: 20,
  perUnitCount: 4,
};

export function getSectionTitle(section: SectionKey): string {
  if (section === 'mixed') return MIXED_META.title;
  const found = UNITS.find((u) => u.sectionKey === section);
  return found ? `Unit ${found.id}: ${found.title}` : 'Practice Session';
}
