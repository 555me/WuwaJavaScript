"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.getJellyfishFollowShooterAbilityType = exports.BARRIER_MAX_STEP_DISTANCE = exports.BARRIER_RIPPLE_COOLDOWN_MS = exports.BARRIER_RIPPLE_ACTOR_KEY = exports.FOLLOW_TAG_ID = exports.MOVE_TAG_ID = void 0;
exports.MOVE_TAG_ID = 1417801357;
exports.FOLLOW_TAG_ID = -574287902;
exports.BARRIER_RIPPLE_ACTOR_KEY = "JellyfishBarrierRipple";
exports.BARRIER_RIPPLE_COOLDOWN_MS = 500;
exports.BARRIER_MAX_STEP_DISTANCE = 1e3;
const abilityMap = new Map([[0, 19]]);

function getJellyfishFollowShooterAbilityType(e)
{
    return abilityMap.get(e) ?? void 0
}
exports.getJellyfishFollowShooterAbilityType = getJellyfishFollowShooterAbilityType;
//# sourceMappingURL=JellyfishFollowDefine.js.map
