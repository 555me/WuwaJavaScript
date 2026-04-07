"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleEntityRedirectFilter = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Pool_1 = require("../../../Core/Container/Pool"),
    SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1 = require("../../../Core/Define/ConfigQuery/SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../Module/Activity/ActivityControllerHolder"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    KscUtil_1 = require("../KscUtil"),
    PinballBattleEntityModel_1 = require("./PinballBattleEntityModel"),
    ENTITY_POOL_SIZE = 100;
class PinballBattleWorldEntityModel {
    constructor() {
        this.Uid = 0, this.CombatId = 0, this.PropertyId = 0, this.AssetPath = void 0, this.SplineId = void 0, this.BuffIdLayers = void 0, this.AttributeMap = void 0
    }
}
class PinballBattleEntityRedirectFilter extends KscSubControllerBase_1.KscEntityRedirectFilter {
    constructor() {
        super(...arguments), this.Bed = [], this.JNu = [], this.IYc = new Map
    }
    OnCreateEntity(e, t) {
        e = PinballBattleEntityModel_1.PinballBattleEntityModelBuilder.Get(e, t);
        return !!e && ((t = this.FillUpModelInfo(e)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 90, "创建星弹奇游实体失败: " + t, ["creatureId", e.Uid], ["templateId", e.TemplateId], ["combatId", e.CombatId], ["subTypeId", e.SubTypeId]), e.Release()) : this.YNu(e), !0)
    }
    YNu(e) {
        let t = e;
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(3),
            r = e.GetEntity(t.Uid);
        if (r) r.Update(t), t.Release(), t = r;
        else {
            r = e.TryAddEntity(t);
            if (r) return Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 60, "创建星弹奇游实体失败: " + r, ["creatureId", t.Uid], ["templateId", t.TemplateId], ["subTypeId", t.SubTypeId]), void t.Release()
        }
        ModelManager_1.ModelManager.GameModeModel.MapDone ? this.ZNu(t) : this.Bed.push(t)
    }
    OnInstantiateEntities() {
        for (const e of this.Bed) this.ZNu(e);
        this.Bed.length = 0
    }
    ZNu(o) {
        const e = o.Uid,
            n = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController,
            a = o;
        var t, r = n.GetEntityTransform(o.Position, o.Rotation)?.ToUeTransform() ?? new UE.TransformDouble(o.Rotation.ToUeRotator(), o.Position.ToUeVector(), Vector_1.Vector.OneVectorDouble),
            i = this.IYc.get(o.Uid);
        if (i) {
            if (i.CombatId === o.CombatId && i.PropertyId === o.PropertyId && i.SplineId === o.SplineId) return;
            i.SplineId && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(i.SplineId, o.Uid, 2), i.CombatId = o.CombatId, i.PropertyId = o.PropertyId, i.SplineId = o.SplineId, i.AssetPath = o.AssetPath, i.BuffIdLayers = o.BuffIdLayers, i.AttributeMap = o.AttributeMap, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(o.Uid, 3)
        } else {
            let e = PinballBattleEntityRedirectFilter.TYc.Get();
            (e = e || PinballBattleEntityRedirectFilter.TYc.Create()).Uid = o.Uid, e.CombatId = o.CombatId, e.PropertyId = o.PropertyId, e.AssetPath = o.AssetPath, e.SplineId = o.SplineId, e.BuffIdLayers = o.BuffIdLayers, e.AttributeMap = o.AttributeMap, this.IYc.set(o.Uid, e)
        }
        let l = void 0;
        o.SplineId && (l = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(o.SplineId, o.Uid, 2)), 850001 === a.EntityType && (i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballMonsterConfigById(a.ConfigId), o.PropertyId = i.Prop, t = KscUtil_1.KscUtil.ToBuffParam(i.InitBuffs), o.BuffIdLayers ? Object.assign(o.BuffIdLayers, t) : o.BuffIdLayers = t, o.AttributeMap || (o.AttributeMap = {}), (t = n.GetModel().PinballMonsterAttrConfigs.get(i.Prop)) && t.forEach((e, t) => {
            o.AttributeMap[t] = e
        }), i = n.GetModel().MonsterAttrRate, o.AttributeMap[2] *= i.get(3) ?? 1, o.AttributeMap[13] = o.AttributeMap[2], o.AttributeMap[3] *= o.AttributeMap[2], o.AttributeMap[7] *= i.get(7) ?? 1, o.AttributeMap[10] *= i.get(10) ?? 1), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
            CreatureId: o.Uid,
            SimpleCombatId: o.CombatId,
            AssetPath: o.AssetPath,
            PropertyId: o.PropertyId,
            Transform: r,
            Spline: l,
            Buffs: o.BuffIdLayers,
            AttributeMap: o.AttributeMap,
            Faction: void 0,
            RenderActor: void 0,
            FinishCallback: t => {
                if (e === o.Uid) {
                    var r, i, l = t.DaEntity_;
                    let e = void 0;
                    l && l.IsA(UE.KSC_DA_Shape2D_Entity.StaticClass()) && (l = l.SceneComp) && (l = l.Pivot, r = t.K2_GetActorLocation(), i = t.GetTransform(), l = new UE.Vector(l.X, l.Y, 0), i = i.TransformVector(l), e = new UE.VectorDouble(r.X + i.X, r.Y + i.Y, r.Z - i.Z), t.SetLocationByWorld(e)), t.IsA(UE.KSC_Shape2D_Entity_Bar.StaticClass()) ? n.OnAddKscBar(t, e) : t.IsA(UE.KSC_Shape2D_Entity_Enemy.StaticClass()) && 4 === t.DaEntity_?.EntityType && (l = ConfigManager_1.ConfigManager.PinballConfig.GetPinballMonsterConfigById(a.ConfigId), ActivityControllerHolder_1.ActivityControllerHolder.PinballController?.ShowBossTips(l.MonsterType), n.BindBossSkillStateChangeDelegate(t))
                }
            }
        })
    }
    OnRemoveEntity(e) {
        e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(3)?.RemoveEntity(e);
        return e && (850001 === e.EntityType ? this.HDr(e, 0) : this.HDr(e, 4), e.Release()), !0
    }
    HDr(e, t) {
        var r = this.IYc.get(e.Uid);
        r && (this.IYc.delete(e.Uid), PinballBattleEntityRedirectFilter.TYc.Put(r), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(e.Uid, t), r.SplineId) && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(r.SplineId, e.Uid, 2)
    }
    Reset() {
        ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(3).GetAllEntities(this.JNu);
        for (const e of this.JNu) this.TryRemoveEntity(e.Uid);
        this.JNu.length = 0, PinballBattleEntityModel_1.PinballBattleEntityModelBuilder.Clear(), super.Reset();
        for (const t of this.IYc.values()) PinballBattleEntityRedirectFilter.TYc.Put(t);
        this.IYc.clear(), PinballBattleEntityRedirectFilter.TYc.Clear(), this.Bed.length = 0
    }
    FillUpModelInfo(e) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(e.TemplateId);
        if (!t) return "实体模板不存在";
        t = (0, IComponent_1.getComponent)(t.ComponentsData, "SimpleCombatComponent");
        if (!t) return "战斗组件不存在";
        e.CombatId = t.Id;
        t = SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1.configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.GetConfig(e.CombatId, e.SubTypeId);
        if (!t) return "战斗配置不存在";
        e.PrefabPath = t.PrefabPath, e.AssetPath = t.DaPath, e.PropertyId = t.PropertyId, e.EntityType = t.SimpleCombatId
    }
}(exports.PinballBattleEntityRedirectFilter = PinballBattleEntityRedirectFilter).TYc = new Pool_1.Pool(ENTITY_POOL_SIZE, () => new PinballBattleWorldEntityModel);
//# sourceMappingURL=PinballBattleEntityRedirectFilter.js.map