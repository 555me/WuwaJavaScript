"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PotatoEntityRedirectFilter = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
Pool_1 = require("../../../Core/Container/Pool");
SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1 = require("../../../Core/Define/ConfigQuery/SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId");
Vector_1 = require("../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
KscSubControllerBase_1 = require("../KscSubControllerBase");
PotatoEntityModel_1 = require("./PotatoEntityModel");
ENTITY_POOL_SIZE = 100;
class PotatoWorldEntityModel
{

    constructor()
    {

        this.Uid = 0;
        this.CombatId = 0;
        this.PropertyId = 0;
        this.AssetPath = void 0;
        this.SplineId = void 0;
        this.BuffIdLayers = void 0;
        this.AttributeMap = void 0
    }
}
class PotatoEntityRedirectFilter extends KscSubControllerBase_1.KscEntityRedirectFilter
{

    constructor()
    {

        super(...arguments);
        this.Bed = [];
        this.JNu = [];
        this.IYc = new Map;
        this.WMC = void 0
    }
    OnCreateEntity(e, t)
    {

        e = PotatoEntityModel_1.PotatoEntityModelBuilder.Get(e, t);
        return !!e && ((t = this.FillUpModelInfo(e)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 20, "创建Potato实体失败: " + t, ["creatureId", e.Uid], ["templateId", e.TemplateId], ["combatId", e.CombatId], ["subTypeId", e.SubTypeId]), e.Release()) : this.YNu(e), !0)
    }
    YNu(e)
    {

        let t = e;
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(4);
        o = e.GetEntity(t.Uid);
        if (o) o.Update(t), t.Release();
        t = o;
        else
        {

            o = e.TryAddEntity(t);
            if (o) return Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 20, "创建Potato实体失败: " + o, ["creatureId", t.Uid], ["templateId", t.TemplateId], ["subTypeId", t.SubTypeId]), void t.Release()
        }
        ModelManager_1.ModelManager.GameModeModel.MapDone ? this.ZNu(t) : this.Bed.push(t)
    }
    OnInstantiateEntities()
    {

        for (const e of this.Bed) this.ZNu(e);
        this.Bed.length = 0
    }
    ZNu(n)
    {

        2 === n.EntityType && Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 17, "[Potato]开始创建玩家实体", ["creatureId", n.Uid], ["templateId", n.TemplateId], ["subTypeId", n.SubTypeId], ["assetPath", n.AssetPath]);
        const l = n.Uid;
        a = n;
        var e = new UE.TransformDouble(n.Rotation.ToUeRotator(), n.Position.ToUeVector(), Vector_1.Vector.OneVectorDouble);
        t = this.IYc.get(n.Uid);
        if (t)
        {

            if (t.CombatId === n.CombatId && t.PropertyId === n.PropertyId && t.SplineId === n.SplineId) return;
            t.SplineId && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(t.SplineId, n.Uid, 2);
            t.CombatId = n.CombatId;
            t.PropertyId = n.PropertyId;
            t.SplineId = n.SplineId;
            t.AssetPath = n.AssetPath;
            t.BuffIdLayers = n.BuffIdLayers;
            t.AttributeMap = n.AttributeMap, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(n.Uid, 3)
        }
        else
        {

            let e = PotatoEntityRedirectFilter.TYc.Get();
            (e = e || PotatoEntityRedirectFilter.TYc.Create()).Uid = n.Uid;
            e.CombatId = n.CombatId;
            e.PropertyId = n.PropertyId;
            e.AssetPath = n.AssetPath;
            e.SplineId = n.SplineId;
            e.BuffIdLayers = n.BuffIdLayers;
            e.AttributeMap = n.AttributeMap;
            this.IYc.set(n.Uid, e)
        }
        let o = void 0;
        r = (n.SplineId && (o = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(n.SplineId, n.Uid, 2)), void 0);
        i = void 0;
        3 === n.EntityType && (this.WMC || (this.WMC = new CustomPromise_1.CustomPromise); r = this.WMC; i = e =>
        {

            var t = e;
            e = ConfigManager_1.ConfigManager.KurotatoConfig?.GetWeaponConfigByWeaponId(a.ConfigId);
            if (e)
            {

                var o = e.InheritScale;
                if (o)
                    for (var [r, i] of o) t.AddInheritScaleItem(r, i);
                o = e.InheritSource;
                if (o)
                    for (var [n, l] of o) t.AddInheritSourceItem(n, l)
            }
            e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.KscPlayerEntity;
            t.SetSummonerEntity(e)
        }), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity(
        {

            CreatureId: n.Uid,
            SimpleCombatId: n.CombatId,
            AssetPath: n.AssetPath,
            PropertyId: n.PropertyId,
            Transform: e,
            Spline: o,
            Buffs: n.BuffIdLayers,
            AttributeMap: n.AttributeMap,
            Faction: void 0,
            RenderActor: void 0,
            OnEntityAdd: i,
            FinishCallback: e =>
            {

                if (l === n.Uid)
                    if (2 === a.EntityType)
                    {

                        var t, o, r;
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 17, "[Potato]创建玩家实体成功", ["creatureId", n.Uid], ["templateId", n.TemplateId], ["subTypeId", n.SubTypeId], ["assetPath", n.AssetPath]), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.SetKscPlayerEntity(e, a.Uid), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.OnPlayerEntityCreated();
                        for ([, t] of ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.KscEntities) t.Valid && (o = t.KscEntity?.GetMoveComponent()) && (r = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.KscPlayerEntity, o.IsA(UE.KSC_Move_Approach.StaticClass()) ? r && o.SetTargetEntity(r) : o.IsA(UE.KSC_Move_MultiStage.StaticClass()) && o.SetTargetEntity(r));
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated);
                        this.WMC?.SetResult()
                    }
                else
                {

                    var i;
                    3 === a.EntityType ? (ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.OnWeaponCreated(e, n.IncId), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.DamageMap.set(a.Uid, 0)) : 1 === a.EntityType && (e = e.GetMoveComponent()) && (i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.KscPlayerEntity, e.IsA(UE.KSC_Move_Approach.StaticClass()) ? i && e.SetTargetEntity(i) : e.IsA(UE.KSC_Move_MultiStage.StaticClass()) && i && e.SetTargetEntity(i))
                }
            },
            WaitToBegin: r?.Promise
        })
    }
    OnRemoveEntity(e)
    {

        e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(4)?.RemoveEntity(e);
        return e && (1 === e.EntityType ? this.HDr(e, 0) : this.HDr(e, 4), e.Release()), !0
    }
    HDr(e, t)
    {

        var o = this.IYc.get(e.Uid);
        o && (this.IYc.delete(e.Uid), PotatoEntityRedirectFilter.TYc.Put(o), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(e.Uid, t), o.SplineId) && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(o.SplineId, e.Uid, 2)
    }
    Reset()
    {

        ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetSubModel(4).GetAllEntities(this.JNu);
        for (const e of this.JNu) this.TryRemoveEntity(e.Uid);
        this.JNu.length = 0, PotatoEntityModel_1.PotatoEntityModelBuilder.Clear(), super.Reset();
        for (const t of this.IYc.values()) PotatoEntityRedirectFilter.TYc.Put(t);
        this.IYc.clear(), PotatoEntityRedirectFilter.TYc.Clear();
        this.Bed.length = 0
    }
    FillUpModelInfo(e)
    {

        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(e.TemplateId);
        if (!t) return "实体模板不存在";
        t = (0, IComponent_1.getComponent)(t.ComponentsData, "SimpleCombatComponent");
        if (!t) return "战斗组件不存在";
        e.CombatId = t.Id;
        t = SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1.configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.GetConfig(e.CombatId, e.SubTypeId);
        if (!t) return "战斗配置不存在";
        e.PrefabPath = t.PrefabPath;
        e.AssetPath = t.DaPath;
        e.PropertyId = t.PropertyId
    }
}(exports.PotatoEntityRedirectFilter = PotatoEntityRedirectFilter).TYc = new Pool_1.Pool(ENTITY_POOL_SIZE, () => new PotatoWorldEntityModel);
//# sourceMappingURL=PotatoEntityRedirectFilter.js.map
