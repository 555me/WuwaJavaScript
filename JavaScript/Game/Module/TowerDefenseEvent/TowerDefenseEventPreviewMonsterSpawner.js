"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TowerDefenseEventPreviewMonsterSpawner = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Pool_1 = require("../../../Core/Container/Pool"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    EffectContext_1 = require("../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TowerDefenseEventRemoveReason_1 = require("./Define/TowerDefenseEventRemoveReason"),
    TowerDefenseEventEntityModel_1 = require("./Model/TowerDefenseEventEntityModel"),
    TowerDefenseEventConfig_1 = require("./TowerDefenseEventConfig"),
    SPLINE_POOL_SIZE = 10,
    MAX_TICK_DELTA = 1e3;
class TowerDefenseEventSplineMonsterSpawner {
    constructor() {
        this.OQt = void 0, this.Htn = 0, this.Yod = 0, this._0e = 0, this.yYu = [], this.SYu = new Map, this.EYu =
            0, this.IYu = 0
    }
    Init(e, t, r) {
        this.OQt = e, this.Htn = t, this.Yod = TimeUtil_1.TimeUtil.SetTimeMillisecond(r.pid), this._0e = TimeUtil_1
            .TimeUtil.SetTimeMillisecond(r.vid), this.EYu = this.Yod, this.IYu = 0;
        for (const o of r.TKu) {
            var s = TowerDefenseEventEntityModel_1.TowerDefenseEventMonsterModel.InitFromConfigId(o),
                i = TowerDefenseEventConfig_1.TowerDefenseEventConfig.FillUpModelInfo(s);
            i ? (Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60, "初始化预览怪物失败: " + i, ["configId",
                    s.ConfigId
                ], ["templateId", s.TemplateId], ["combatId", s.CombatId], ["subTypeId", s.SubTypeId]), s
                .Release()) : this.yYu.push(s)
        }
    }
    OnTick(e) {
        0 === this.yYu.length || e > MAX_TICK_DELTA || (this.EYu -= e, 0 < this.EYu) || (this.IYu %= this.yYu
            .length, this.TYu(), this.EYu = this.EYu % this._0e + this._0e, this.IYu += 1)
    }
    TYu() {
        var t = this.yYu[this.IYu];
        if (t) {
            var r, s, i = this.OQt.GetSpawnUid();
            let e = void 0;
            !this.Htn || (e = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(this.Htn, i,
                3)) || ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(this.Htn, i, 3), e ? (r = e
                    .D_GetLocationAtSplinePoint(0, 1), s = e.GetRotationAtSplinePoint(0, 1), s = new UE
                    .TransformDouble(s, r, Vector_1.Vector.OneVectorDouble), ControllerHolder_1.ControllerHolder
                    .KuroSimpleCombatController.AsyncAddEntity({
                        CreatureId: i,
                        SimpleCombatId: t.CombatId,
                        AssetPath: t.AssetPath,
                        PropertyId: t.PropertyId,
                        Transform: s,
                        Spline: e,
                        IsPreview: !0
                    }), this.SYu.set(i, t)) : Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60,
                    "预览怪物生成失败，样条线组件未找到", ["configId", t.ConfigId], ["splineId", this.Htn])
        }
    }
    RemovePreviewMonster(e) {
        var t = this.SYu.get(e);
        t && (t.SplineId && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(t.SplineId, e, 3), this.SYu
            .delete(e))
    }
    Ned() {
        this.SYu.forEach((e, t) => {
            ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntity(t,
                    TowerDefenseEventRemoveReason_1.TowerDefenseEventRemoveReason.Preview), e.SplineId &&
                ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(e.SplineId, t, 3)
        }), this.SYu.clear();
        for (const e of this.yYu) e.Release();
        this.yYu.length = 0
    }
    Reset() {
        this.Ned()
    }
}
class TowerDefenseEventPreviewMonsterSpawner {
    constructor() {
        this.MYu = 1, this.zod = new Map, this.ked = [], this.Oed = new Map
    }
    Init(e) {
        this.Reset(), this.qed(e), this.Ged()
    }
    Ged() {
        ModelManager_1.ModelManager.TowerDefenseEventModel.GetWaveSplineIds(this.ked);
        for (const r of this.ked) {
            var e, t;
            ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(r, 0, 3) ? (e = ModelManager_1
                    .ModelManager.GameSplineModel.GetSplineActorBySplineId(r))
                .SplineData?.Type !== IComponent_1.ESplineType.Effect ? (ModelManager_1.ModelManager.GameSplineModel
                    .ReleaseSpline(r, 0, 3), Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60,
                        "预览怪物组样条线类型错误", ["splineId", r], ["splineType", e.SplineData?.Type])) : (t = EffectSystem_1
                    .EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils
                        .DefaultTransformDouble, e.SplineData.Effect,
                        "TowerDefenseEventPreviewMonsterSpawner.PreviewSplines", new EffectContext_1.EffectContext(
                            void 0, e)), EffectSystem_1.EffectSystem.IsValid(t) && (EffectSystem_1.EffectSystem
                        .GetEffectActor(t)
                        .K2_AttachToActor(e, void 0, 2, 2, 2, !1), EffectSystem_1.EffectSystem
                        .SetEffectIgnoreVisibilityOptimize(t, !0)), this.Oed.set(r, t)) : (ModelManager_1
                    .ModelManager.GameSplineModel.ReleaseSpline(r, 0, 3), Log_1.Log.CheckError() && Log_1.Log.Error(
                        "TowerDefenseEvent", 60, "预览怪物组样条线加载失败", ["splineId", r]))
        }
    }
    Fed() {
        for (var [e, t] of this.Oed.entries()) ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(e, 0, 3),
            EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t,
                "TowerDefenseEventPreviewMonsterSpawner.ReleaseSplines", !0);
        this.Oed.clear(), this.ked.length = 0
    }
    qed(e) {
        for (const s in e) {
            var t = e[s];
            if (t && 0 !== t.TKu.length) {
                var r = Number(s);
                if (isNaN(r)) Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60, "预览怪物组样条线ID无效", [
                    "splineId", s
                ]);
                else {
                    let e = TowerDefenseEventPreviewMonsterSpawner.Jod.Get();
                    (e = e || TowerDefenseEventPreviewMonsterSpawner.Jod.Create())
                    .Init(this, r, t), this.zod.set(r, e)
                }
            }
        }
    }
    GetSpawnUid() {
        return this.MYu += 2, this.MYu
    }
    OnTick(e) {
        if (0 !== this.zod.size)
            for (const t of this.zod.values()) t.OnTick(e)
    }
    Zod() {
        this.zod.forEach(e => {
            e.Reset(), TowerDefenseEventPreviewMonsterSpawner.Jod.Put(e)
        }), this.zod.clear()
    }
    RemovePreviewMonster(e) {
        for (const t of this.zod.values()) t.RemovePreviewMonster(e)
    }
    Reset() {
        this.MYu = 1, this.Fed(), this.Zod()
    }
    Clear() {
        this.Reset(), TowerDefenseEventPreviewMonsterSpawner.Jod.Clear()
    }
}(exports.TowerDefenseEventPreviewMonsterSpawner = TowerDefenseEventPreviewMonsterSpawner)
.Jod = new Pool_1.Pool(SPLINE_POOL_SIZE, () => new TowerDefenseEventSplineMonsterSpawner);
//# sourceMappingURL=TowerDefenseEventPreviewMonsterSpawner.js.map
