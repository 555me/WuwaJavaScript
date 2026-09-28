"use strict";

function IsClearBehavior(e)
{
    return "OnCleared" in e
}

function IsLandBehavior(e)
{
    return "OnLandedBottom" in e
}

function IsSwapEffectBehavior(e)
{
    return "OnSwapped" in e
}
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.IsSwapEffectBehavior = exports.IsLandBehavior = exports.IsClearBehavior = void 0;
exports.IsClearBehavior = IsClearBehavior;
exports.IsLandBehavior = IsLandBehavior;
exports.IsSwapEffectBehavior = IsSwapEffectBehavior;
//# sourceMappingURL=PieceComponent.js.map
