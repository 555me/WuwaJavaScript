"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleEntityRedirectFilter = exports.PINBALL_PRE_RESET_TAG = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Pool_1 = require("../../../Core/Container/Pool"),
    SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1 = require(
        "../../../Core/Define/ConfigQuery/SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../Module/Activity/ActivityControllerHolder"),
    UiTimeDilation_1 = require("../../Ui/Base/UiTimeDilation"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    KscUtil_1 = require("../KscUtil"),
    PinballBattleEntityModel_1 = require("./PinballBattleEntityModel"),
    ENTITY_POOL_SIZE = 100;
exports.PINBALL_PRE_RESET_TAG = "PinballPreReset";
class PinballBattleWorldEntityModel {
    constructor() {
        this.Uid = 0, this.CombatId = 0, this.PropertyId = 0, this.AssetPath = void 0, this.SplineId = void 0, this
            .BuffIdLayers = void 0, this.AttributeMap = void 0
    }
}
class PinballBattleEntityRedirectFilter extends KscSubControllerBase_1.KscEntityRedirectFilter {
        constructor() {
            super(...arguments), this.Bed = [], this.JNu = [], this.IYc = new Map
        }
        OnCreateEntity(e, t) {
            e = PinballBattleEntityModel_1.PinballBattleEntityModelBuilder.Get(e, t);
            return !!e && ((t = this.FillUpModelInfo(e)) ? (Log_1.Log.CheckError() && Log_1.Log.Error(
                "PinballBattle", 90, "创建星弹奇游实体失败: " + t, ["creatureId", e.Uid], ["templateId", e
                    .TemplateId
                ], ["combatId", e.CombatId], ["subTypeId", e.SubTypeId]), e.Release()) : this.YNu(e), !0)
        }
        YNu(e) {
            let t = e;
            var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(3),
                r = e.GetEntity(t.Uid);
            if (r) r.Update(t), t.Release(), t = r;
            else {
                r = e.TryAddEntity(t);
                if (r) return Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 60, "创建星弹奇游实体失败: " + r, [
                    "creatureId", t.Uid
                ], ["templateId", t.TemplateId], ["subTypeId", t.SubTypeId]), void t.Release()
            }
            ModelManager_1.ModelManager.GameModeModel.MapDone ? this.ZNu(t) : this.Bed.push(t)
        }
        OnInstantiateEntities() {
            for (const e of this.Bed) this.ZNu(e);
            this.Bed.length = 0
        }
        ZNu(r) {
            var e = void 0;
            const i = r.Uid,
                o = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController,
                l = o.GetModel(),
                n = r;
            var t, e = o.GetEntityTransform(r.Position, r.Rotation)
                ?.ToUeTransform() ?? new UE.TransformDouble(r.Rotation.ToUeRotator(), r.Position.ToUeVector(),
                    Vector_1.Vector.OneVectorDouble),
                a = this.IYc.get(r.Uid);
            if (a) {
                if (a.CombatId === r.CombatId && a.PropertyId === r.PropertyId && a.SplineId === r.SplineId) return;
                a.SplineId && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(a.SplineId, r.Uid, 2), a
                    .CombatId = r.CombatId, a.PropertyId = r.PropertyId, a.SplineId = r.SplineId, a.AssetPath = r
                    .AssetPath, a.BuffIdLayers = r.BuffIdLayers, a.AttributeMap = r.AttributeMap, ControllerHolder_1
                    .ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(r.Uid, 3)
            } else {
                let e = PinballBattleEntityRedirectFilter.TYc.Get();
                (e = e || PinballBattleEntityRedirectFilter.TYc.Create())
                .Uid = r.Uid, e.CombatId = r.CombatId, e.PropertyId = r.PropertyId, e.AssetPath = r.AssetPath, e
                    .SplineId = r.SplineId, e.BuffIdLayers = r.BuffIdLayers, e.AttributeMap = r.AttributeMap, this
                    .IYc.set(r.Uid, e)
            }
            let s = void 0;
            r.SplineId && (s = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(r.SplineId, r
                    .Uid, 2)), 850001 === n.EntityType ? (a = ConfigManager_1.ConfigManager.PinballConfig
                    .GetPinballMonsterConfigById(n.ConfigId), r.PropertyId = a.Prop, t = KscUtil_1.KscUtil
                    .ToBuffParam(a.InitBuffs), r.BuffIdLayers ? Object.assign(r.BuffIdLayers, t) : r.BuffIdLayers =
                    t, r.AttributeMap || (r.AttributeMap = {}), (t = o.GetModel()
                        .PinballMonsterAttrConfigs.get(a.Prop)) && t.forEach((e, t) => {
                        r.AttributeMap[t] = e
                    }), a = o.GetModel()
                    .MonsterAttrRate, r.AttributeMap[2] *= a.get(3) ?? 1, r.AttributeMap[13] = r.AttributeMap[2], r
                    .AttributeMap[3] *= r.AttributeMap[2], r.AttributeMap[7] *= a.get(7) ?? 1, r.AttributeMap[10] *=
                    a.get(10) ?? 1, l.FirstWaveMonsterTracker.Add(i)) : 850002 === n.EntityType && l
                .CurWaveMachineTracker.Add(i), void 0 !== n.AssetPath && (t = ResourceSystem_1.ResourceSystem.Load(n
                    .AssetPath, UE.KSC_DA_Shape2D_Entity, "PinballBattle")) && t.IsA(UE.KSC_DA_Shape2D_Entity
                    .StaticClass()) && (a = t.SceneComp) && (t = a.Pivot, a = new UE.VectorDouble(t.X, t.Y, 0), t =
                    e.TransformVector(a), a = e.GetLocation(), a = new UE.VectorDouble(a.X + t.X, a.Y + t.Y, a.Z - t
                        .Z), e.SetTranslation(a)), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                .AsyncAddEntity({
                    CreatureId: r.Uid,
                    SimpleCombatId: r.CombatId,
                    AssetPath: r.AssetPath,
                    PropertyId: r.PropertyId,
                    Transform: e,
                    Spline: s,
                    Buffs: r.BuffIdLayers,
                    AttributeMap: r.AttributeMap,
                    Faction: void 0,
                    RenderActor: void 0,
                    FinishCallback: e => {
                        var t;
                        i === r.Uid && (e.IsA(UE.KSC_Shape2D_Entity_Bar.StaticClass()) ? (o.OnAddKscBar(e),
                                l.CurWaveMachineTracker.Complete(i, e)) : e.IsA(UE
                                .KSC_Shape2D_Entity_Enemy.StaticClass()) ? (4 === e.DaEntity_
                                ?.EntityType && (t = ConfigManager_1.ConfigManager.PinballConfig
                                    .GetPinballMonsterConfigById(n.ConfigId), ActivityControllerHolder_1
                                    .ActivityControllerHolder.PinballController?.ShowBossTips(t
                                        .MonsterType), o.BindBossSkillStateChangeDelegate(e)), l
                                .FirstWaveMonsterTracker.Complete(i, e), o.SetSpineCompTickEnabled(e, !
                                    0)) : e.IsA(UE.KSC_Shape2D_Entity_Machine.StaticClass()) && (o
                                .SetSpineCompTickEnabled(e, !0), l.CurWaveMachineTracker.Complete(i, e)
                                ))
                    }
                })
        }
        OnRemoveEntity(e) {
            e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(3)
                ?.RemoveEntity(e);
            return e && (850001 === e.EntityType ? this.HDr(e, 0) : this.HDr(e, 4), e.Release()), !0
        }
        HDr(e, t) {
            var r = this.IYc.get(e.Uid);
            r && (this.IYc.delete(e.Uid), PinballBattleEntityRedirectFilter.TYc.Put(r), ControllerHolder_1
                    .ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(e.Uid, t), r.SplineId) &&
                ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(r.SplineId, e.Uid, 2)
        }
        Hh0(e, t) {
            e = e.GetKscEntityHandle(t)
                ?.KscEntity;
            return !0 === e?.IsA(UE.KSC_Shape2D_Entity_Bar.StaticClass()) || !0 === e?.IsA(UE
                .KSC_Shape2D_Entity_Player.StaticClass()) || !0 === e?.IsA(UE.KSC_Shape2D_Entity_TeamPlayer
                .StaticClass())
        }
        Reset() {
            ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(3)
                .GetAllEntities(this.JNu);
            for (const e of this.JNu) this.TryRemoveEntity(e.Uid);
            this.JNu.length = 0, PinballBattleEntityModel_1.PinballBattleEntityModelBuilder.Clear(), super.Reset();
            for (const t of this.IYc.values()) PinballBattleEntityRedirectFilter.TYc.Put(t);
            this.IYc.clear(), PinballBattleEntityRedirectFilter.TYc.Clear(), this.Bed.length = 0
        }
        PreReset() {
            UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag(exports.PINBALL_PRE_RESET_TAG);
            var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(3);
            e.GetAllEntities(this.JNu);
            for (const o of this.JNu) this.Hh0(e, o.Uid) || this.TryRemoveEntity(o.Uid);
            this.JNu.length = 0;
            var t, r, i = [];
            for ([t, r] of this.IYc) this.Hh0(e, t) || (PinballBattleEntityRedirectFilter.TYc.Put(r), i.push(t));
            for (const l of i) this.IYc.delete(l);
            TimerSystem_1.GameplayTimerSystem.Next(() => {
                TimerSystem_1.GameplayTimerSystem.Next(() => {
                    UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(exports
                        .PINBALL_PRE_RESET_TAG)
                })
            })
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
            e.PrefabPath = t.PrefabPath, e.AssetPath = t.DaPath, e.PropertyId = t.PropertyId, e.EntityType = t
                .SimpleCombatId
        }
    }(exports.PinballBattleEntityRedirectFilter = PinballBattleEntityRedirectFilter)
    .TYc = new Pool_1.Pool(ENTITY_POOL_SIZE, () => new PinballBattleWorldEntityModel);
//# sourceMappingURL=PinballBattleEntityRedirectFilter.js.map
