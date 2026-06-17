"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckEntitySelfDirection = void 0;
const UE = require("ue"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckEntitySelfDirection extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, t, r) {
        var l, i;
        return !(!e || !Number.isFinite(e.Tolerance) || !((t = LevelGamePlayUtils_1.LevelGamePlayUtils
                    .GetEntityHandle(t, r))
                ?.Valid && (r = t.Entity?.GetComponent(1))
                ?.Valid && (l = Vector_1.Vector.Create(r.ActorForwardProxy))
                .Normalize() && (t = e.Direction ?? {}, r = Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t
                        .Z ?? 0), (i = Vector_1.Vector.Create(UE.Rotator.MakeFromEuler(r.ToUeVectorOld())
                        .VectorDouble()))
                    .Normalize()))) && MathUtils_1.MathUtils.GetAngleByVectorDot(i, l) <= MathUtils_1.MathUtils
            .Clamp(e.Tolerance, 0, 180)
    }
}
exports.LevelConditionCheckEntitySelfDirection = LevelConditionCheckEntitySelfDirection;
//# sourceMappingURL=LevelConditionCheckEntitySelfDirection.js.map
