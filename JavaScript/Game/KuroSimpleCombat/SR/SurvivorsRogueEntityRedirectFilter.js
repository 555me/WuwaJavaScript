"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueEntityRedirectFilter = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Pool_1 = require("../../../Core/Container/Pool"),
    SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1 = require(
        "../../../Core/Define/ConfigQuery/SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId"),
    SurvivorsTemplateById_1 = require("../../../Core/Define/ConfigQuery/SurvivorsTemplateById"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    SurvivorsRogueEntityModel_1 = require("./SurvivorsRogueEntityModel"),
    ENTITY_POOL_SIZE = 100;
class SurvivorsRogueWorldEntityModel {
    constructor() {
        this.Uid = 0, this.CombatId = 0, this.PropertyId = 0, this.AssetPath = void 0, this.SplineId = void 0, this
            .BuffIdLayers = void 0, this.AttributeMap = void 0
    }
}
class SurvivorsRogueEntityRedirectFilter extends KscSubControllerBase_1.KscEntityRedirectFilter {
        constructor() {
            super(...arguments), this.Bed = [], this.JNu = [], this.IYc = new Map
        }
        OnCreateEntity(e, r) {
            e = SurvivorsRogueEntityModel_1.SurvivorsRogueEntityModelBuilder.Get(e, r);
            return !!e && ((r = this.FillUpModelInfo(e)) ? (Log_1.Log.CheckError() && Log_1.Log.Error(
                "SurvivorsRogue", 60, "创建幸存者实体失败: " + r, ["creatureId", e.Uid], ["templateId", e
                    .TemplateId
                ], ["combatId", e.CombatId], ["subTypeId", e.SubTypeId]), e.Release()) : this.YNu(e), !0)
        }
        YNu(e) {
            let r = e;
            var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(1),
                t = e.GetEntity(r.Uid);
            if (t) t.Update(r), r.Release(), r = t;
            else {
                t = e.TryAddEntity(r);
                if (t) return Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 60, "创建幸存者实体失败: " + t, [
                    "creatureId", r.Uid
                ], ["templateId", r.TemplateId], ["subTypeId", r.SubTypeId]), void r.Release()
            }
            ModelManager_1.ModelManager.GameModeModel.MapDone ? this.ZNu(r) : this.Bed.push(r)
        }
        OnInstantiateEntities() {
            for (const e of this.Bed) this.ZNu(e);
            this.Bed.length = 0
        }
        ZNu(l) {
            const s = l.Uid;
            var e = new UE.TransformDouble(l.Rotation.ToUeRotator(), l.Position.ToUeVector(), Vector_1.Vector
                    .OneVectorDouble),
                r = this.IYc.get(l.Uid);
            if (r) {
                if (r.CombatId === l.CombatId && r.PropertyId === l.PropertyId && r.SplineId === l.SplineId) return;
                r.SplineId && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(r.SplineId, l.Uid, 2), r
                    .CombatId = l.CombatId, r.PropertyId = l.PropertyId, r.SplineId = l.SplineId, r.AssetPath = l
                    .AssetPath, r.BuffIdLayers = l.BuffIdLayers, r.AttributeMap = l.AttributeMap, ControllerHolder_1
                    .ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(l.Uid, 3)
            } else {
                let e = SurvivorsRogueEntityRedirectFilter.TYc.Get();
                (e = e || SurvivorsRogueEntityRedirectFilter.TYc.Create())
                .Uid = l.Uid, e.CombatId = l.CombatId, e.PropertyId = l.PropertyId, e.AssetPath = l.AssetPath, e
                    .SplineId = l.SplineId, e.BuffIdLayers = l.BuffIdLayers, e.AttributeMap = l.AttributeMap, this
                    .IYc.set(l.Uid, e)
            }
            let t = void 0;
            l.SplineId && (t = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(l.SplineId, l
                .Uid, 2)), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
                CreatureId: l.Uid,
                SimpleCombatId: l.CombatId,
                AssetPath: l.AssetPath,
                PropertyId: l.PropertyId,
                Transform: e,
                Spline: t,
                Buffs: l.BuffIdLayers,
                AttributeMap: l.AttributeMap,
                Faction: void 0,
                RenderActor: void 0,
                FinishCallback: e => {
                    var r, t, o, i, n = l;
                    if (s === l.Uid)
                        if (2 === n.EntityType) {
                            ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel
                                .SetKscPlayerEntity(e, n.Uid), ControllerHolder_1.ControllerHolder
                                .KuroSimpleCombatController.CurSubController.OnPlayerEntityCreated();
                            for ([, r] of ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                                .CurSubModel.KscEntities) r.Valid && (t = r.KscEntity
                            ?.GetMoveComponent()) && t.IsA(UE.KSC_Move_Approach.StaticClass()) && (
                                o = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                                .CurSubModel.KscPlayerEntity) && t.SetTargetEntity(o);
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .SurvivorsRoguePlayerEntityCreated)
                        } else 3 === n.EntityType ? ControllerHolder_1.ControllerHolder
                            .KuroSimpleCombatController.CurSubController.OnWeaponCreated(e) : 1 === n
                            .EntityType && ((n = e.GetMoveComponent()) && n.IsA(UE.KSC_Move_Approach
                                    .StaticClass()) && (i = ControllerHolder_1.ControllerHolder
                                    .KuroSimpleCombatController.CurSubModel.KscPlayerEntity) && n
                                .SetTargetEntity(i), ConfigManager_1.ConfigManager.SurvivorsRogueConfig
                                .IsBoss(l.TemplateId)) && EventSystem_1.EventSystem.Emit(EventDefine_1
                                .EEventName.SurvivorsRogueBossTrackedMarkerUpdate, e.EntityId_, !0)
                }
            })
        }
        OnRemoveEntity(e) {
            var r = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(1),
                t = r?.RemoveEntity(e);
            return t && (1 === t.EntityType ? (ConfigManager_1.ConfigManager.SurvivorsRogueConfig.IsBoss(t
                    .TemplateId) && (r = r.GetLogicProxy(e)) && EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.SurvivorsRogueBossTrackedMarkerUpdate, r, !1), this.HDr(t, 0)) : this.HDr(t, 4),
                t.Release()), !0
        }
        HDr(e, r) {
            var t = this.IYc.get(e.Uid);
            t && (this.IYc.delete(e.Uid), SurvivorsRogueEntityRedirectFilter.TYc.Put(t), ControllerHolder_1
                    .ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(e.Uid, r), t.SplineId) &&
                ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(t.SplineId, e.Uid, 2)
        }
        Reset() {
            ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(1)
                .GetAllEntities(this.JNu);
            for (const e of this.JNu) this.TryRemoveEntity(e.Uid);
            this.JNu.length = 0, SurvivorsRogueEntityModel_1.SurvivorsRogueEntityModelBuilder.Clear(), super
        .Reset();
            for (const r of this.IYc.values()) SurvivorsRogueEntityRedirectFilter.TYc.Put(r);
            this.IYc.clear(), SurvivorsRogueEntityRedirectFilter.TYc.Clear(), this.Bed.length = 0
        }
        FillUpModelInfo(e) {
            var r = e;
            if (1 === r.EntityType && !SurvivorsTemplateById_1.configSurvivorsTemplateById.GetConfig(r.ConfigId))
                return "怪物配置不存在";
            r = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(e.TemplateId);
            if (!r) return "实体模板不存在";
            r = (0, IComponent_1.getComponent)(r.ComponentsData, "SimpleCombatComponent");
            if (!r) return "战斗组件不存在";
            e.CombatId = r.Id;
            r = SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1
                .configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.GetConfig(e.CombatId, e.SubTypeId);
            if (!r) return "战斗配置不存在";
            e.PrefabPath = r.PrefabPath, e.AssetPath = r.DaPath, e.PropertyId = r.PropertyId
        }
    }(exports.SurvivorsRogueEntityRedirectFilter = SurvivorsRogueEntityRedirectFilter)
    .TYc = new Pool_1.Pool(ENTITY_POOL_SIZE, () => new SurvivorsRogueWorldEntityModel);
//# sourceMappingURL=SurvivorsRogueEntityRedirectFilter.js.map
