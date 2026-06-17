"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RbBreakableObstacleItemLogic = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    GameSplineUtils_1 = require("../../Common/GameSplineUtils"),
    RbItemLogicBase_1 = require("./RbItemLogicBase");
class RbBreakableObstacleItemLogic extends RbItemLogicBase_1.RbItemLogicBase {
    constructor() {
        super(...arguments), this.rvi = void 0, this.Ijc = void 0, this.UAe = Vector_1.Vector.Create(0, 0, 0)
    }
    Start(e) {
        var t = this.Owner.ActorTransform.GetLocation();
        this.Ijc = UE.NewArray(UE.VectorDouble);
        for (const s of e.UPm) this.Ijc.Add(new UE.VectorDouble(s.X ? s.X - t.X : 0, s.Y ? s.Y - t.Y : 0, s.Z ?
            s.Z - t.Z : 0));
        e = ControllerHolder_1.ControllerHolder.RollBlockController.GameplaySetting?.BreakableObstacleLinkEffect
            .ToAssetPathName();
        if (this.UAe.FromUeVector(t), e) {
            var i = GameSplineUtils_1.GameSplineUtils.GenerateGuideEffect(this.UAe, this.Ijc, e);
            if (i) {
                this.rvi = i.EffectHandle;
                var r = i.SplineComp;
                if (r) {
                    var o = r.GetNumberOfSplinePoints();
                    for (let e = 0; e < o; e++) r.SetSplinePointType(e, 0, !1);
                    r.UpdateSpline()
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
                "[RbBreakableObstacleItemLogic] GenerateGuideEffect failed", ["CreatureDataId", this.Owner
                    .CreatureDataId
                ], ["EffectPath", e])
        }
    }
    End() {
        this.rvi && (EffectSystem_1.EffectSystem.StopEffectById(this.rvi, "RbBreakableObstacleItemLogic End", !
            1), this.rvi = void 0)
    }
    OnStateChange(e) {
        if (-1278190765 === e || -3775711 === e) {
            e = -1278190765 === e;
            if (this.rvi && (EffectSystem_1.EffectSystem.StopEffectById(this.rvi,
                    "RbBreakableObstacleItemLogic OnStateChange", e), this.rvi = void 0), !e) {
                e = ControllerHolder_1.ControllerHolder.RollBlockController.GameplaySetting
                    ?.BreakableObstacleDestroyLinkEffect.ToAssetPathName();
                if (e && this.Ijc) {
                    var t = GameSplineUtils_1.GameSplineUtils.GenerateGuideEffect(this.UAe, this.Ijc, e);
                    if (t) {
                        this.rvi = t.EffectHandle;
                        var i = t.SplineComp;
                        if (i) {
                            var r = i.GetNumberOfSplinePoints();
                            for (let e = 0; e < r; e++) i.SetSplinePointType(e, 0, !1);
                            i.UpdateSpline()
                        }
                        TimerSystem_1.TimerSystem.Delay(() => {
                                this.rvi && (EffectSystem_1.EffectSystem.StopEffectById(this.rvi,
                                        "RbBreakableObstacleItemLogic OnStateChange", !1), this.rvi =
                                    void 0)
                            }, ControllerHolder_1.ControllerHolder.RollBlockController.GameplaySetting
                            ?.DestroyTime ?? 1e3)
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
                        "[RbBreakableObstacleItemLogic] GenerateGuideEffect failed", ["CreatureDataId", this
                            .Owner.CreatureDataId
                        ], ["EffectPath", e])
                }
            }
        }
    }
}
exports.RbBreakableObstacleItemLogic = RbBreakableObstacleItemLogic;
//# sourceMappingURL=RbBreakableObstacleItemLogic.js.map
