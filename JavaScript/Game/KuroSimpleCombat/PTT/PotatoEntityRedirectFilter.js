"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PotatoEntityRedirectFilter = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    Pool_1 = require("../../../Core/Container/Pool"),
    SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1 = require(
        "../../../Core/Define/ConfigQuery/SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    PotatoEntityModel_1 = require("./PotatoEntityModel"),
    ENTITY_POOL_SIZE = 100;
class PotatoWorldEntityModel {
    constructor() {
        this.Uid = 0, this.CombatId = 0, this.PropertyId = 0, this.AssetPath = void 0, this.SplineId = void 0, this
            .BuffIdLayers = void 0, this.AttributeMap = void 0
    }
}
class PotatoEntityRedirectFilter extends KscSubControllerBase_1.KscEntityRedirectFilter {
        constructor() {
            super(...arguments), this.Bed = [], this.JNu = [], this.IYc = new Map, this.WMC = void 0
        }
        OnCreateEntity(e, o) {
            e = PotatoEntityModel_1.PotatoEntityModelBuilder.Get(e, o);
            return !!e && ((o = this.FillUpModelInfo(e)) ? (Log_1.Log.CheckError() && Log_1.Log.Error(
                "SurvivorsRogue", 20, "创建Potato实体失败: " + o, ["creatureId", e.Uid], ["templateId", e
                    .TemplateId
                ], ["combatId", e.CombatId], ["subTypeId", e.SubTypeId]), e.Release()) : this.YNu(e), !0)
        }
        YNu(e) {
            let o = e;
            var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(4),
                t = e.GetEntity(o.Uid);
            if (t) t.Update(o), o.Release(), o = t;
            else {
                t = e.TryAddEntity(o);
                if (t) return Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 20, "创建Potato实体失败: " + t,
                        ["creatureId", o.Uid], ["templateId", o.TemplateId], ["subTypeId", o.SubTypeId]), void o
                    .Release()
            }
            ModelManager_1.ModelManager.GameModeModel.MapDone ? this.ZNu(o) : this.Bed.push(o)
        }
        OnInstantiateEntities() {
            for (const e of this.Bed) this.ZNu(e);
            this.Bed.length = 0
        }
        ZNu(a) {
            2 === a.EntityType && Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 17,
                "[Potato]开始创建玩家实体", ["creatureId", a.Uid], ["templateId", a.TemplateId], ["subTypeId", a
                    .SubTypeId
                ], ["assetPath", a.AssetPath]);
            const l = a.Uid,
                s = a;
            var e = new UE.TransformDouble(a.Rotation.ToUeRotator(), a.Position.ToUeVector(), Vector_1.Vector
                    .OneVectorDouble),
                o = this.IYc.get(a.Uid);
            if (o) {
                if (o.CombatId === a.CombatId && o.PropertyId === a.PropertyId && o.SplineId === a.SplineId) return;
                o.SplineId && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(o.SplineId, a.Uid, 2), o
                    .CombatId = a.CombatId, o.PropertyId = a.PropertyId, o.SplineId = a.SplineId, o.AssetPath = a
                    .AssetPath, o.BuffIdLayers = a.BuffIdLayers, o.AttributeMap = a.AttributeMap, ControllerHolder_1
                    .ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(a.Uid, 3)
            } else {
                let e = PotatoEntityRedirectFilter.TYc.Get();
                (e = e || PotatoEntityRedirectFilter.TYc.Create())
                .Uid = a.Uid, e.CombatId = a.CombatId, e.PropertyId = a.PropertyId, e.AssetPath = a.AssetPath, e
                    .SplineId = a.SplineId, e.BuffIdLayers = a.BuffIdLayers, e.AttributeMap = a.AttributeMap, this
                    .IYc.set(a.Uid, e)
            }
            let t = void 0,
                r = (a.SplineId && (t = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(a
                    .SplineId, a.Uid, 2)), void 0),
                i = void 0;
            3 !== a.EntityType && 5 !== a.EntityType || (this.WMC || (this.WMC = new CustomPromise_1.CustomPromise),
                r = this.WMC, i = t => {
                    if (t.IsA(UE.KSC_Entity_Weapon.StaticClass())) {
                        var r = t;
                        let e = void 0,
                            o = void 0;
                        if (3 === s.EntityType ? (t = ConfigManager_1.ConfigManager.KurotatoConfig
                                ?.GetWeaponConfigByWeaponId(s.ConfigId)) && (e = t.InheritScale, o = t
                                .InheritSource) : 5 === s.EntityType && (t = ConfigManager_1.ConfigManager
                                .KurotatoConfig?.GetStructureConfigById(s.ConfigId)) && (e = t.InheritScale, o =
                                t.InheritSource), e)
                            for (var [i, n] of e) r.AddInheritScaleItem(i, n);
                        if (o)
                            for (var [a, l] of o) r.AddInheritSourceItem(a, l);
                        t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel
                            ?.KscPlayerEntity;
                        r.SetSummonerEntity(t)
                    } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 20,
                        "Potato实体类型非KSC_Entity_Weapon，跳过继承属性设置", ["creatureId", s.Uid], ["templateId", s
                            .TemplateId
                        ], ["entityType", s.EntityType])
                }), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
                CreatureId: a.Uid,
                SimpleCombatId: a.CombatId,
                AssetPath: a.AssetPath,
                PropertyId: a.PropertyId,
                Transform: e,
                Spline: t,
                Buffs: a.BuffIdLayers,
                AttributeMap: a.AttributeMap,
                Faction: void 0,
                RenderActor: void 0,
                OnEntityAdd: i,
                FinishCallback: e => {
                    if (l === a.Uid)
                        if (2 === s.EntityType) {
                            var o, t, r;
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 17,
                                    "[Potato]创建玩家实体成功", ["creatureId", a.Uid], ["templateId", a
                                        .TemplateId
                                    ], ["subTypeId", a.SubTypeId], ["assetPath", a.AssetPath]),
                                ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                                .CurSubModel.SetKscPlayerEntity(e, s.Uid), ControllerHolder_1
                                .ControllerHolder.KuroSimpleCombatController.CurSubController
                                .OnPlayerEntityCreated();
                            for ([, o] of ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                                .CurSubModel.KscEntities) o.Valid && (t = o.KscEntity
                            ?.GetMoveComponent()) && (r = ControllerHolder_1.ControllerHolder
                                .KuroSimpleCombatController.CurSubModel.KscPlayerEntity, t.IsA(UE
                                    .KSC_Move_Approach.StaticClass()) ? r && t.SetTargetEntity(r) :
                                t.IsA(UE.KSC_Move_MultiStage.StaticClass()) && t.SetTargetEntity(r));
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .SurvivorsRoguePlayerEntityCreated), this.WMC?.SetResult()
                        } else {
                            var i, n;
                            3 === s.EntityType ? (ControllerHolder_1.ControllerHolder
                                    .KuroSimpleCombatController.CurSubController.OnWeaponCreated(e, a
                                        .IncId), ControllerHolder_1.ControllerHolder
                                    .KuroSimpleCombatController.CurSubModel.DamageMap.set(s.Uid, 0)) :
                                5 === s.EntityType ? (ControllerHolder_1.ControllerHolder
                                    .KuroSimpleCombatController.CurSubController.OnSummonedCreated(e),
                                    ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                                    .CurSubModel.DamageMap.set(s.Uid, 0), ControllerHolder_1
                                    .ControllerHolder.KuroSimpleCombatController.CurSubController
                                    .NotifyStructureUpdate(s.ConfigId, e.EntityId_, !0)) : 1 === s
                                .EntityType && ((n = e.GetMoveComponent()) && (i = ControllerHolder_1
                                        .ControllerHolder.KuroSimpleCombatController.CurSubModel
                                        .KscPlayerEntity, n.IsA(UE.KSC_Move_Approach.StaticClass()) ?
                                        i && n.SetTargetEntity(i) : n.IsA(UE.KSC_Move_MultiStage
                                            .StaticClass()) && (n = n, i && n.SetTargetEntity(i), this
                                            .Kb0(n, s))), ControllerHolder_1.ControllerHolder
                                    .KuroSimpleCombatController.CurSubController.NotifyMonsterUpdate(s
                                        .ConfigId, e.EntityId_, !0))
                        }
                },
                WaitToBegin: r?.Promise
            })
        }
        OnRemoveEntity(e) {
            var o, t, r = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(4),
                i = r?.RemoveEntity(e);
            return i && (1 === i.EntityType ? (o = i, (t = r.GetLogicProxy(e)) && ControllerHolder_1
                .ControllerHolder.KuroSimpleCombatController.CurSubController.NotifyMonsterUpdate(o
                    .ConfigId, t, !1), this.HDr(i, 0)) : (5 === i.EntityType && (o = i, (t = r
                    .GetLogicProxy(e)) && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                .CurSubController.NotifyStructureUpdate(o.ConfigId, t, !1), this.HDr(i, 0)), this.HDr(i,
                4)), i.Release()), !0
        }
        HDr(e, o) {
            var t = this.IYc.get(e.Uid);
            t && (this.IYc.delete(e.Uid), PotatoEntityRedirectFilter.TYc.Put(t), ControllerHolder_1.ControllerHolder
                    .KuroSimpleCombatController.RemoveEntityByReasonType(e.Uid, o), t.SplineId) && ModelManager_1
                .ModelManager.GameSplineModel.ReleaseSpline(t.SplineId, e.Uid, 2)
        }
        Reset() {
            ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(4)
                .GetAllEntities(this.JNu);
            for (const e of this.JNu) this.TryRemoveEntity(e.Uid);
            this.JNu.length = 0, PotatoEntityModel_1.PotatoEntityModelBuilder.Clear(), super.Reset();
            for (const o of this.IYc.values()) PotatoEntityRedirectFilter.TYc.Put(o);
            this.IYc.clear(), PotatoEntityRedirectFilter.TYc.Clear(), this.Bed.length = 0, this.WMC = void 0
        }
        Kb0(e, o) {
            var t = this.Qb0(o);
            if (t) {
                var {
                    WaypointsId: r,
                    Loop: t
                } = t, i = ConfigManager_1.ConfigManager.KurotatoConfig.GetWaypointsById(r);
                if (i) {
                    i = i.WaypointsEntityId;
                    if (i && 0 !== i.length) {
                        for (const a of i) {
                            var n = ModelManager_1.ModelManager.CreatureModel.GetEntityData(a);
                            n?.Transform?.Pos ? e.AddWaypoint(n.Transform.Pos.X ?? 0, n.Transform.Pos.Y ?? 0) :
                                Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 20,
                                    "KurotatoWaypoints路径点实体不存在", ["creatureId", o.Uid], ["waypointsId", r], [
                                        "pbDataId", a
                                    ])
                        }
                        e.SetWaypointLoop(t)
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 20, "KurotatoWaypoints配置不存在", [
                    "creatureId", o.Uid
                ], ["waypointsId", r])
            }
        }
        Qb0(e) {
            var o = e.SpawnConfigId,
                t = e.SpawnConfigGroupIndex;
            if (o) {
                var r = ConfigManager_1.ConfigManager.KurotatoConfig.GetSpawnById(o);
                if (r) {
                    var i = r.WaypointIds;
                    if (!i || t < 0 || t >= i.length) Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue",
                        20, "KurotatoSpawn.WayPointIds索引越界", ["creatureId", e.Uid], ["spawnConfigId", o], [
                            "groupIndex", t
                        ], ["length", i?.length ?? 0]);
                    else {
                        var i = i[t];
                        if (i) return {
                            WaypointsId: i,
                            Loop: !!((i = r.WaypointLoop) && t < i.length) && i[t]
                        }
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 20, "KurotatoSpawn配置不存在", [
                    "creatureId", e.Uid
                ], ["spawnConfigId", o])
            }
        }
        FillUpModelInfo(e) {
            var o = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(e.TemplateId);
            if (!o) return "实体模板不存在";
            o = (0, IComponent_1.getComponent)(o.ComponentsData, "SimpleCombatComponent");
            if (!o) return "战斗组件不存在";
            e.CombatId = o.Id;
            o = SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1
                .configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.GetConfig(e.CombatId, e.SubTypeId);
            if (!o) return "战斗配置不存在";
            e.PrefabPath = o.PrefabPath, e.AssetPath = o.DaPath, e.PropertyId = o.PropertyId
        }
    }(exports.PotatoEntityRedirectFilter = PotatoEntityRedirectFilter)
    .TYc = new Pool_1.Pool(ENTITY_POOL_SIZE, () => new PotatoWorldEntityModel);
//# sourceMappingURL=PotatoEntityRedirectFilter.js.map
