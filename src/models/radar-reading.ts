import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { radarCollectionSchema, type RadarCollection } from "./radar-collection.js";
import { radarEvidenceSchema, type RadarEvidence } from "./radar-evidence.js";
import { radarSentimentSchema, type RadarSentiment } from "./radar-sentiment.js";
import { radarTickerContextSchema, type RadarTickerContext } from "./radar-ticker-context.js";

export type RadarReading = {
  ticker: string;
  sector: string;
  market: string;
  marketExposureBaseline: number;
  marketExposureCurrent: number;
  collection: RadarCollection;
  stories: number;
  articles: number;
  outlets: number;
  modelStories: number;
  modelOutlets: number;
  baselineStories: number;
  baselineActiveDays: number;
  storiesPerWindowUnadjusted: number;
  storiesExpected: number;
  tailProbability: number;
  newsZ: number;
  anomalyReason: string;
  candidateNewsSpike: boolean;
  sent: RadarSentiment;
  sentPrev: RadarSentiment;
  sentDelta: number;
  evidenceUids: string[];
  name: string;
  evidence: RadarEvidence[];
  eventContext?: RadarTickerContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const radarReadingSchema: Schema<RadarReading> = s.object<RadarReading>(
  {
    ticker: s.string(),
    sector: s.string(),
    market: s.string(),
    marketExposureBaseline: s.int(),
    marketExposureCurrent: s.int(),
    collection: radarCollectionSchema,
    stories: s.int(),
    articles: s.int(),
    outlets: s.int(),
    modelStories: s.int(),
    modelOutlets: s.int(),
    baselineStories: s.int(),
    baselineActiveDays: s.int(),
    storiesPerWindowUnadjusted: s.float64(),
    storiesExpected: s.float64(),
    tailProbability: s.float64(),
    newsZ: s.float64(),
    anomalyReason: s.string(),
    candidateNewsSpike: s.boolean(),
    sent: radarSentimentSchema,
    sentPrev: radarSentimentSchema,
    sentDelta: s.float64(),
    evidenceUids: s.array(s.string()),
    name: s.string(),
    evidence: s.array(s.lazy(() => radarEvidenceSchema)),
    eventContext: s.optional(s.lazy(() => radarTickerContextSchema)),
    _keysMap: {
      marketExposureBaseline: "market_exposure_baseline",
      marketExposureCurrent: "market_exposure_current",
      modelStories: "model_stories",
      modelOutlets: "model_outlets",
      baselineStories: "baseline_stories",
      baselineActiveDays: "baseline_active_days",
      storiesPerWindowUnadjusted: "stories_per_window_unadjusted",
      storiesExpected: "stories_expected",
      tailProbability: "tail_probability",
      newsZ: "news_z",
      anomalyReason: "anomaly_reason",
      candidateNewsSpike: "candidate_news_spike",
      sentPrev: "sent_prev",
      sentDelta: "sent_delta",
      evidenceUids: "evidence_uids",
      eventContext: "event_context",
    },
  },
  { additionalProperties: s.json() },
);
