"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FindSunSpiritGuideLine = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../../GlobalData");
class FindSunSpiritGuideLine {
    constructor() {
        this.Hnr = void 0, this.zie = void 0, this._9r = void 0, this.tat = "", this.rvi = 0, this.A9f = void 0,
            this.D9f = () => {
                this.A9f = void 0, EffectSystem_1.EffectSystem.IsValid(this.rvi) && EffectSystem_1.EffectSystem
                    .StopEffectById(this.rvi, "[FindSunSpiritGuideLine.Clear]", !1)
            }
    }
    Init(t) {
        this.Hnr?.IsValid() ? this.Hnr.D_K2_SetActorTransform(t.ToUeTransform(), !1, void 0, !0) : (t =
            ActorSystem_1.ActorSystem.Get(UE.BP_BasePathLine_C.StaticClass(), t.ToUeTransform()), (t = (this
                    .Hnr = t)
                .GetComponentByClass(UE.SplineComponent.StaticClass()))
            .ClearSplinePoints(), this.zie = t, this._9r = UE.NewArray(UE.VectorDouble))
    }
    Clear() {
        this.zie = void 0, this._9r = void 0, this.A9f?.Remove(), this.A9f = void 0;
        var t = () => {
                this.Hnr?.IsValid() && (ActorSystem_1.ActorSystem.Put("FindSunSpiritGuideLine.Clear", this.Hnr),
                    this.Hnr = void 0)
            },
            i = this.rvi;
        EffectSystem_1.EffectSystem.IsValid(i) ? (EffectSystem_1.EffectSystem.AddFinishCallback(i, t),
            EffectSystem_1.EffectSystem.StopEffectById(i, "[FindSunSpiritGuideLine.Clear]", !1)) : t()
    }
    SpawnGuideLine(t, i, e) {
        if (this.Hnr?.IsValid()) {
            if (EffectSystem_1.EffectSystem.IsValid(this.rvi)) {
                if (t === this.tat) return this.U9f(i), this.A9f?.Remove(), void(this.A9f = TimerSystem_1
                    .GameplayTimerSystem.Delay(this.D9f, e));
                EffectSystem_1.EffectSystem.StopEffectById(this.rvi, "[FindSunSpiritGuideLine.Clear]", !1)
            }
            var s = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils
                .DefaultTransformDouble, t, "[FindSunSpiritGuideLine.SpawnGuideLine]", new EffectContext_1
                .EffectContext(void 0, this.Hnr));
            EffectSystem_1.EffectSystem.IsValid(s) ? (this.rvi = s, this.tat = t, EffectSystem_1.EffectSystem
                .GetEffectActor(s)
                .K2_AttachToActor(this.Hnr, void 0, 2, 2, 2, !1), this.U9f(i), this.A9f = TimerSystem_1
                .GameplayTimerSystem.Delay(this.D9f, e)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "LevelPlay", 48, "虚影找日灵SpawnGuideLine失败")
        }
    }
    U9f(t) {
        this._9r.Empty();
        for (const i of t) this._9r.Add(i.ToUeVector());
        this.zie.D_SetSplinePoints(this._9r, 1, !0)
    }
}
exports.FindSunSpiritGuideLine = FindSunSpiritGuideLine;
//# sourceMappingURL=FindSunSpiritGuideLine.js.map
