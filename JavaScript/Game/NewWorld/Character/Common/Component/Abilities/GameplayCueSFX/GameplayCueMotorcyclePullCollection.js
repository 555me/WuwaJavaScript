"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueMotorcyclePullCollection = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GrapplingHookPointComponent_1 = require("../../../../Custom/Components/GrapplingHookPointComponent"),
    GameplayCueHookCommonItem_1 = require("./CommonItem/GameplayCueHookCommonItem"),
    GameplayCueBase_1 = require("./GameplayCueBase"),
    NORMALIZE = .01,
    PULL_COLLECTION_EFFECT_BUFF_ID = 640003034;
class GameplayCueMotorcyclePullCollection extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.$$o = void 0, this.CDg = void 0, this.I5g = void 0, this.Wnr = void 0, this
            .T5g = Vector_1.Vector.Create(0, 0, 0), this.Lz = Vector_1.Vector.Create(0, 0, 0), this.b5g = !1,
            this.R5g = !1, this.L5g = 0
    }
    OnInit() {}
    OnDisable() {
        this.I5g?.RemoveBuff(PULL_COLLECTION_EFFECT_BUFF_ID, 1, "模拟摩托车采集物采集过程结束"), this.R5g = !0
    }
    OnTick(t) {
        this.$$o && (this.b5g ? this.w5g(t) : this.P5g(t))
    }
    w5g(t) {
        var e;
        this.R5g ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 79, "模拟摩托车采集物采集过程已经结束") : !(e =
                ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity.GetComponent(3))
            ?.Valid || (this.L5g = Math.min(this.L5g + GrapplingHookPointComponent_1
                    .PULL_COLLECTION_ACCELERATION, GrapplingHookPointComponent_1.PULL_COLLECTION_MOVE_MAX_SPEED
                    ), this.Lz.DeepCopy(e.ActorLocationProxy), this.Lz.SubtractionEqual(this.T5g)
                .SizeSquared() < GrapplingHookPointComponent_1.CAPTURE_LENGTH_SQUARE) ? (this.I5g?.RemoveBuff(
                PULL_COLLECTION_EFFECT_BUFF_ID, 1, "模拟摩托车采集物采集过程结束"), this.R5g = !0) : (this.Lz.Normalize(
                    NORMALIZE), this.Lz.MultiplyEqual(this.L5g * t)
                .AdditionEqual(this.T5g), this.$$o?.Tick(this.Lz.ToUeVector()), this.T5g.DeepCopy(this.Lz))
    }
    P5g(t) {
        var e;
        this.CDg?.Valid && this.CDg.Active && ((e = this.CDg.TriggerLocation.ToUeVector()) ? (this.$$o?.Tick(e),
            this.Wnr = e) : this.Wnr && this.$$o?.Tick(this.Wnr))
    }
    OnCreate() {
        var t = this.EntityHandle.Entity?.GetComponent(61);
        t?.Valid ? (this.I5g = this.EntityHandle.Entity?.GetComponent(261), this.I5g?.Valid ? (t = t
                    .PullingTarget)
                ?.Valid && t.Active ? (this.CDg = t, this.b5g = !t.PullCollectionWithProgress, this.b5g && this
                    .T5g.DeepCopy(this.CDg.TriggerLocation), this.$$o = GameplayCueHookCommonItem_1
                    .GameplayCueHookCommonItem.Spawn(this.ActorInternal, FNameUtil_1.FNameUtil.GetDynamicFName(
                        this.CueConfig.Socket), this.T5g.ToUeVector(), this.inC())) : Log_1.Log.CheckError() &&
                Log_1.Log.Error("SceneItem", 79, "GameplayCueMotorcyclePullCollection播放失败, 当前探索组件正在交互实体已失效") :
                Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                    "GameplayCueMotorcyclePullCollection播放失败, 摩托车Buff组件已失效")) : Log_1.Log.CheckError() && Log_1
            .Log.Error("SceneItem", 79, "GameplayCueMotorcyclePullCollection播放失败, 摩托车探索组件已失效")
    }
    inC() {
        var e = this.EntityHandle.Entity?.GetComponent(1),
            o = this.CueConfig.Resources;
        if (!e?.Valid) return o;
        var i = [];
        for (let t = 0; t < o.length; t++) i[t] = e.GetReplaceEffect(o[t]) ?? o[t];
        return i
    }
    OnDestroy() {
        this.$$o && (this.$$o.Destroy(), this.$$o = void 0)
    }
}
exports.GameplayCueMotorcyclePullCollection = GameplayCueMotorcyclePullCollection;
//# sourceMappingURL=GameplayCueMotorcyclePullCollection.js.map
