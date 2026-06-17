"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FinalBattleEntityRedirectFilter = void 0;
const UE = require("ue"),
    Pool_1 = require("../../../Core/Container/Pool"),
    SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1 = require(
        "../../../Core/Define/ConfigQuery/SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    KscLog_1 = require("../KscLog"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    FinalBattleEntityModel_1 = require("./FinalBattleEntityModel"),
    ENTITY_POOL_SIZE = 100;
class FinalBattleWorldEntityModel {
    constructor() {
        this.Uid = 0, this.CombatId = 0, this.PropertyId = 0, this.AssetPath = void 0, this.SplineId = void 0, this
            .BuffIdLayers = void 0, this.AttributeMap = void 0
    }
}
class FinalBattleEntityRedirectFilter extends KscSubControllerBase_1.KscEntityRedirectFilter {
        constructor() {
            super(...arguments), this.Bed = [], this.JNu = [], this.IYc = new Map
        }
        OnCreateEntity(e, t) {
            e = FinalBattleEntityModel_1.FinalBattleEntityModelBuilder.Get(e, t);
            return !!e && ((t = this.FillUpModelInfo(e)) ? (KscLog_1.KscLog.Error("Common", 17, void 0,
                "创建FinalBattle实体失败: " + t, ["creatureId", e.Uid], ["templateId", e.TemplateId], [
                    "subTypeId", e.SubTypeId
                ]), e.Release()) : this.YNu(e), !0)
        }
        YNu(e) {
            let t = e;
            var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(5),
                r = e?.GetEntity(t.Uid);
            if (r) r.Update(t), t.Release(), t = r;
            else {
                r = e?.TryAddEntity(t);
                if (r) return KscLog_1.KscLog.Error("Common", 17, void 0, "创建FinalBattle实体失败: " + r, ["creatureId",
                    t.Uid
                ], ["templateId", t.TemplateId], ["subTypeId", t.SubTypeId]), void t.Release()
            }
            ModelManager_1.ModelManager.GameModeModel.MapDone ? this.ZNu(t) : this.Bed.push(t)
        }
        OnInstantiateEntities() {
            for (const e of this.Bed) this.ZNu(e);
            this.Bed.length = 0
        }
        ZNu(l) {
            var e = new UE.TransformDouble(l.Rotation.ToUeRotator(), l.Position.ToUeVector(), Vector_1.Vector
                .OneVectorDouble);
            const n = l.Uid;
            var t = this.IYc.get(l.Uid);
            if (t) {
                if (t.CombatId === l.CombatId && t.PropertyId === l.PropertyId && t.AssetPath === l.AssetPath && t
                    .SplineId === l.SplineId && t.BuffIdLayers === l.BuffIdLayers && t.AttributeMap === l
                    .AttributeMap) return;
                t.SplineId && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(t.SplineId, l.Uid, 2), t
                    .CombatId = l.CombatId, t.PropertyId = l.PropertyId, t.AssetPath = l.AssetPath, t.SplineId = l
                    .SplineId, t.BuffIdLayers = l.BuffIdLayers, t.AttributeMap = l.AttributeMap, ControllerHolder_1
                    .ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(l.Uid, 3)
            } else {
                let e = FinalBattleEntityRedirectFilter.TYc.Get();
                (e = e || FinalBattleEntityRedirectFilter.TYc.Create())
                .Uid = l.Uid, e.CombatId = l.CombatId, e.PropertyId = l.PropertyId, e.AssetPath = l.AssetPath, e
                    .SplineId = l.SplineId, e.BuffIdLayers = l.BuffIdLayers, e.AttributeMap = l.AttributeMap, this
                    .IYc.set(l.Uid, e)
            }
            let r = void 0;
            l.SplineId && (r = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(l.SplineId, l
                .Uid, 2)), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
                CreatureId: l.Uid,
                SimpleCombatId: l.CombatId,
                AssetPath: l.AssetPath,
                PropertyId: l.PropertyId,
                Transform: e,
                Spline: r,
                Buffs: l.BuffIdLayers,
                AttributeMap: l.AttributeMap,
                Faction: void 0,
                RenderActor: void 0,
                FinishCallback: e => {
                    if (n === l.Uid && e?.IsValid())
                        if (2 === l.EntityType) {
                            var t, r, o;
                            ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel
                                .SetKscPlayerEntity(e, l.Uid), ControllerHolder_1.ControllerHolder
                                .KuroSimpleCombatController.CurSubController.OnPlayerEntityCreated();
                            for ([, t] of ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                                .CurSubModel.KscEntities) t.Valid && (r = t.KscEntity
                            ?.GetMoveComponent()) && (o = ControllerHolder_1.ControllerHolder
                                .KuroSimpleCombatController.CurSubModel.KscPlayerEntity, r.IsA(UE
                                    .KSC_Move_Approach.StaticClass()) ? o && r.SetTargetEntity(o) :
                                r.IsA(UE.KSC_Move_MultiStage.StaticClass()) && r.SetTargetEntity(o))
                        } else {
                            var i;
                            1 === l.EntityType && (e = e.GetMoveComponent()) && (i = ControllerHolder_1
                                .ControllerHolder.KuroSimpleCombatController.CurSubModel
                                .KscPlayerEntity, e.IsA(UE.KSC_Move_Approach.StaticClass()) ? i && e
                                .SetTargetEntity(i) : e.IsA(UE.KSC_Move_MultiStage.StaticClass()) &&
                                e.SetTargetEntity(i))
                        }
                }
            })
        }
        OnRemoveEntity(e) {
            e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(5)
                ?.RemoveEntity(e);
            return e && (this.HDr(e, 1 === e.EntityType ? 0 : 4), e.Release()), !0
        }
        HDr(e, t) {
            var r = this.IYc.get(e.Uid);
            r && (this.IYc.delete(e.Uid), FinalBattleEntityRedirectFilter.TYc.Put(r), ControllerHolder_1
                    .ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(e.Uid, t), r.SplineId) &&
                ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(r.SplineId, e.Uid, 2)
        }
        Reset() {
            ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(5)
                ?.GetAllEntities(this.JNu);
            for (const e of this.JNu) this.TryRemoveEntity(e.Uid);
            this.JNu.length = 0, FinalBattleEntityModel_1.FinalBattleEntityModelBuilder.Clear(), super.Reset();
            for (const t of this.IYc.values()) FinalBattleEntityRedirectFilter.TYc.Put(t);
            this.IYc.clear(), FinalBattleEntityRedirectFilter.TYc.Clear(), this.Bed.length = 0
        }
        FillUpModelInfo(e) {
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(e.TemplateId);
            if (!t) return "实体模板不存在";
            t = (0, IComponent_1.getComponent)(t.ComponentsData, "SimpleCombatComponent");
            if (!t) return "战斗组件不存在";
            e.CombatId = t.Id;
            t = SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1
                .configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.GetConfig(e.CombatId, e.SubTypeId);
            if (!t) return "战斗配置不存在";
            e.PrefabPath = t.PrefabPath, e.AssetPath = t.DaPath
        }
    }(exports.FinalBattleEntityRedirectFilter = FinalBattleEntityRedirectFilter)
    .TYc = new Pool_1.Pool(ENTITY_POOL_SIZE, () => new FinalBattleWorldEntityModel);
//# sourceMappingURL=FinalBattleEntityRedirectFilter.js.map
