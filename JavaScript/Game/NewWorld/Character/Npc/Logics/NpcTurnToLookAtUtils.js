"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcTurnToLookAtUtils = void 0;
const Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
AiContollerLibrary_1 = require("../../../../AI/Controller/AiContollerLibrary");
class NpcTurnToLookAtUtils
{
    static ShouldUseLookAtForSmallAngle(o, t; r = NpcTurnToLookAtUtils.SMALL_ANGLE_TURN_TO_LOOK_AT_THRESHOLD)
    {
        t = Vector_1.Vector.Create(t);
        if (t.SubtractionEqual(o.ActorLocationProxy); t.Z = 0, t.IsNearlyZero()) return !1;
        t.Normalize();
        o = Vector_1.Vector.Create(o.ActorForwardProxy);
        return o.Z = 0, !o.IsNearlyZero() && (o.Normalize(), MathUtils_1.MathUtils.GetAngleByVectorDot(o, t) < r)
    }
    static TurnToTargetOrLookAtForSmallAngle(o, t, r, e; l = !1; i = 0; s = !1, n)
    {
        if (s)
        {
            s = o.GetComponent(207);
            if (s) return s.SightTarget(n ?? r, NpcTurnToLookAtUtils.SMALL_ANGLE_TURN_TO_LOOK_AT_CONTEXT), 1
        }
        return AiContollerLibrary_1.AiControllerLibrary.TurnToTarget(t, r, e, l, i), 0
    }
    static ClearSmallAngleTurnToLookAt(o)
    {
        (o?.GetComponent(207))?.SightTarget(void 0, NpcTurnToLookAtUtils.SMALL_ANGLE_TURN_TO_LOOK_AT_CONTEXT)
    }
}(exports.NpcTurnToLookAtUtils = NpcTurnToLookAtUtils).SMALL_ANGLE_TURN_TO_LOOK_AT_THRESHOLD = 30;
NpcTurnToLookAtUtils.SMALL_ANGLE_TURN_TO_LOOK_AT_CONTEXT = 0;
//# sourceMappingURL=NpcTurnToLookAtUtils.js.map
