# KianFrontLearning

Independent learning portal migrated from KianFront 90cf1b6f6d0bef4bc9b2ca1f9f30aac21bc275d8 (validation #13 success). Original history remains in KianFront. The learning app is an initial scaffold; actual LMS functionality remains to be implemented.

Node 22 / pnpm 10.12.1: corepack enable, pnpm install, pnpm typecheck, pnpm build, pnpm dev. Development and start port 3002. Shared packages are reviewed local snapshots of KianFrontShared 7744c38bb3d4a7f9df8a40b7ed1022c8f2dd7b0a; change canonical source first and sync snapshots with provenance. No cross-repository CI secret required. Lockfile and real gateway/browser tests pending. Independent CI on push, PR and manual dispatch.
