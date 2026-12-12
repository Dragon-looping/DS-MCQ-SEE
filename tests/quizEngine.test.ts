import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildSectionQuestions,
  computeQuizResults,
  getUnitQuestions,
  toSessionQuestion,
} from '../src/engine/quizEngine.ts';
import type { Question, UnitId } from '../src/types.ts';

const questionsPath = path.resolve(process.cwd(), 'src/data/questions.json');
const questions: Question[] = JSON.parse(fs.readFileSync(questionsPath, 'utf-8'));

describe('Question Bank Integrity', () => {
  it('loads exactly 150 original questions', () => {
    assert.equal(questions.length, 150);
  });

  it('has exactly 30 questions in each of Units 1 to 5', () => {
    for (const unit of [1, 2, 3, 4, 5] as UnitId[]) {
      const unitQs = questions.filter((q) => q.unit === unit);
      assert.equal(unitQs.length, 30, `Unit ${unit} should have 30 questions`);
    }
  });

  it('validates all 150 questions have 4 non-empty options, valid correctIndex, and explanation', () => {
    const ids = new Set<string>();
    for (const q of questions) {
      assert.ok(!ids.has(q.id), `Duplicate ID ${q.id}`);
      ids.add(q.id);
      assert.equal(q.options.length, 4, `${q.id} should have 4 options`);
      for (const opt of q.options) {
        assert.ok(opt.trim().length > 0, `${q.id} has empty option`);
      }
      assert.ok(
        Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 3,
        `${q.id} has invalid correctIndex ${q.correctIndex}`
      );
      assert.ok(q.explanation.trim().length > 0, `${q.id} missing explanation`);
    }
  });
});

describe('Individual Unit Tests', () => {
  it('keeps each unit test strictly isolated to its own 30 questions', () => {
    for (const unit of [1, 2, 3, 4, 5] as UnitId[]) {
      const unitTest = getUnitQuestions(questions, unit, false);
      assert.equal(unitTest.length, 30);
      assert.ok(unitTest.every((q) => q.unit === unit));
    }
  });
});

describe('Mixed Practice Engine', () => {
  it('selects exactly 20 questions with 4 from each unit and no duplicates across 25 draws', () => {
    const seenOrders = new Set<string>();
    for (let run = 0; run < 25; run++) {
      const mixed = buildSectionQuestions(questions, 'mixed');
      assert.equal(mixed.length, 20);

      const ids = new Set(mixed.map((q) => q.id));
      assert.equal(ids.size, 20, 'Mixed practice must not contain duplicates');

      const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      for (const q of mixed) {
        counts[q.unit] += 1;
      }
      for (const unit of [1, 2, 3, 4, 5]) {
        assert.equal(counts[unit], 4, `Unit ${unit} should have exactly 4 questions in Mixed`);
      }

      seenOrders.add(mixed.map((q) => q.id).join(','));
    }
    assert.ok(seenOrders.size > 1, 'Mixed practice should randomize selections across runs');
  });
});

describe('Option-ID Shuffling & Correctness Evaluation', () => {
  it('assigns stable option IDs, shuffles option positions, and preserves correct answer mapping across all 150 questions', () => {
    const observedPositions = new Set<number>();

    for (let run = 0; run < 10; run++) {
      for (const q of questions) {
        const expectedCorrectText = q.options[q.correctIndex];
        const sq = toSessionQuestion(q, true);

        assert.equal(sq.options.length, 4);
        const optIds = new Set(sq.options.map((o) => o.id));
        assert.equal(optIds.size, 4, `${q.id} options must have 4 unique IDs`);

        const matchedIdx = sq.options.findIndex((o) => o.id === sq.correctOptionId);
        assert.ok(matchedIdx >= 0 && matchedIdx <= 3);
        assert.equal(
          sq.options[matchedIdx].text,
          expectedCorrectText,
          `${q.id} correctOptionId must map to original correct text`
        );
        observedPositions.add(matchedIdx);
      }
    }

    assert.equal(
      observedPositions.size,
      4,
      'Shuffled correct answers should appear across all 4 positions (A, B, C, D)'
    );
  });

  it('computes accurate score, percentage, accuracy, and unit breakdown using option IDs', () => {
    const sample = buildSectionQuestions(questions, 'mixed');
    const answers: Record<string, string> = {};

    // Answer first 10 correctly, next 5 incorrectly, leave 5 unattempted
    for (let i = 0; i < 10; i++) {
      answers[sample[i].id] = sample[i].correctOptionId;
    }
    for (let i = 10; i < 15; i++) {
      const wrongOpt = sample[i].options.find((o) => o.id !== sample[i].correctOptionId)!;
      answers[sample[i].id] = wrongOpt.id;
    }

    const res = computeQuizResults(sample, answers);
    assert.equal(res.totalQuestions, 20);
    assert.equal(res.attemptedCount, 15);
    assert.equal(res.correctCount, 10);
    assert.equal(res.incorrectCount, 5);
    assert.equal(res.unattemptedCount, 5);
    assert.equal(res.score, 10);
    assert.equal(res.percentage, 50);
    assert.equal(res.accuracy, 67);
    assert.equal(res.unitBreakdown.length, 5);
    assert.equal(
      res.unitBreakdown.reduce((acc, u) => acc + u.total, 0),
      20
    );
  });
});
