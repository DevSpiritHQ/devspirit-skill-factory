# Focus Guard

**Status: Experimental (0.1.0).** Maintains a primary task while handling tangents through CONTINUE, PARK, BRANCH and SWITCH.

The skill recommends branching first, and only creates a new session after user approval **when the current agent host exposes a verified supported action**. Otherwise it produces a ready handoff rather than pretending to create a session.

No global prompt changes or background monitoring are installed automatically. Optional short global rule is described in [integration](../../docs/INTEGRATIONS.md).
