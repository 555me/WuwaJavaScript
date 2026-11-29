"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscSubControllerBase = exports.KscEntityRedirectFilter = exports.DIVIDED_TEN_THOUSAND = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../Core/Actor/ActorSystem");
CustomPromise_1 = require("../../Core/Common/CustomPromise");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Time_1 = require("../../Core/Common/Time");
CommonParamById_1 = require("../../Core/Define/ConfigCommon/CommonParamById");
KSCBasePropertyByKscGameplayType_1 = require("../../Core/Define/ConfigQuery/KSCBasePropertyByKscGameplayType");
KSCDamageByKscGameplayType_1 = require("../../Core/Define/ConfigQuery/KSCDamageByKscGameplayType");
SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1 = require("../../Core/Define/ConfigQuery/SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
MathUtils_1 = require("../../Core/Utils/MathUtils");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
TimeUtil_1 = require("../Common/TimeUtil");
GlobalData_1 = require("../GlobalData");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
LguiUtil_1 = require("../Module/Util/LguiUtil");
UiLayer_1 = require("../Ui/UiLayer");
KscEnv_1 = require("./KscEnv");
KscLog_1 = require("./KscLog");
KscUtil_1 = require("./KscUtil");
PLAYER_ENTITY_KEY = (exports.DIVIDED_TEN_THOUSAND = 1e-4, 1001);
class KscEntityRedirectFilter
{
    constructor()
    {
        this.lYc = new Set;
        this.TryCreateEntity = e =>
        {
            var t = KscEntityRedirectFilter.KNu;
            t.clear();
            for (const o of e.zEs)
            {
                var i = o.C3s;
                t.set(i, o)
            }
            var s = t.has("sEu");
            return void 0 !== t.get("WVu")?.WVu?.KVu?.GNc ? (Info_1.Info.IsBuildDevelopmentOrDebug && KscLog_1.KscLog.Debug("Common", 61, void 0, "塔防辅助机不拦截", ["CreatureDataId", e.s5n]), !1) : (s && (this.lYc.add(MathUtils_1.MathUtils.LongToNumber(e.s5n)); this.OnCreateEntity(e, t) || KscLog_1.KscLog.Error("Common", 61, void 0, "创建KSC实体数据失败", ["CreatureDataId", e.s5n])), t.clear(), s)
        };
        this.InstantiateEntities = () =>
        {
            this.OnInstantiateEntities()
        };
        this.TryRemoveEntity = e => !!this.lYc.has(e) && (this.lYc.delete(e); this.OnRemoveEntity(e) || KscLog_1.KscLog.Error("Common", 61, void 0, "移除KSC实体数据失败", ["CreatureDataId", e]), !0)
    }
    Reset()
    {
        this.lYc.clear()
    }
    OnCreateEntity(e, t)
    {
        return !1
    }
    OnInstantiateEntities()
    {}
    OnRemoveEntity(e)
    {
        return !1
    }
}(exports.KscEntityRedirectFilter = KscEntityRedirectFilter).KNu = new Map;
class KscSubControllerBase
{
    constructor()
    {
        this.PAd = 1;
        this.SubModel = void 0;
        this.EnableSyncEntityTimeScaleToPlayer = !1;
        this.upS = void 0;
        this.cpS = 1;
        this.RedirectFilter = void 0;
        this.HeadInfos = (0, puerts_1.$ref)(UE.NewArray(UE.KSC_HeadHpContext));
        this.HeadStateScaleCurve = void 0;
        this.HeadStateDynamicBatchActor = void 0;
        this.HeadStateViewActor = void 0
    }
    get Model()
    {
        return this.SubModel
    }
    Init(e)
    {
        this.CreateModel();
        this.Model.KscGameplayType = e;
        this.OnInit()
    }
    InitMap()
    {
        this.Model.Init();
        this.Model.KscInitState = 1;
        this.InitConstVar();
        this.InitPropertyConfigs();
        this.InitEntityAndSkillDt();
        this.InitEntityFilter();
        this.OnInitMap();
        this.AddEvents()
    }
    OnPreload()
    {
        const t = new CustomPromise_1.CustomPromise;
        return this.PreloadAsync().then(() =>
        {
            t.SetResult(!0)
        }; e =>
        {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("CombatInfo", 17, "Preload异常", e, ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("CombatInfo", 17, "Preload异常", ["error", e]);
            t.SetResult(!1)
        }), ["KSC Preload", t]
    }
    async PreloadAsync()
    {
        await this.PreloadHeadStateRes()
    }
    MapLoaded()
    {
        this.Model.KscInitState = 2;
        this.vYc();
        this.PAd = 1;
        this.InitDamageConfigs();
        this.OnMapLoaded()
    }
    WorldDone()
    {
        this.Model.KscInitState = 3;
        this.OnWorldDone();
        this.InitHeadStateManagerRes();
        this.AddKscPlayerEntity()
    }
    WorldReset()
    {
        this.wcv();
        this.RemoveInputLayer(), void 0 !== this.upS && (this.GetPossessedPlayerEntity()?.Entity?.GetComponent(140))?.RemoveForeverTimeScale(this.upS);
        this.EnableSyncEntityTimeScaleToPlayer = !1;
        this.upS = void 0;
        this.cpS = 1;
        this.OnWorldReset();
        this.yYc()
    }
    ClearMap()
    {
        this.RemoveEvents();
        this.ResetEntityFilter();
        this.OnClearMap();
        this.ClearHeadState();
        this.Model.Clear()
    }
    Tick(e)
    {
        Time_1.Time.TimeDilation !== this.PAd && (this.PAd = Time_1.Time.TimeDilation, KscEnv_1.KscEnv.KscWorld?.SetWorldTimeDilation(this.PAd));
        this.SyncPlayerTransform();
        this.SyncPlayerTimeScale();
        this.HandleHeadHpInfos(e);
        this.PushPlayerHp();
        this.OnTick(e)
    }
    Clear()
    {
        this.OnClear()
    }
    IsTargetMap(e)
    {
        return !1
    }
    CreateModel()
    {}
    ClearModel()
    {}
    OnInit()
    {}
    OnInitMap()
    {}
    OnMapLoaded()
    {}
    OnWorldDone()
    {}
    OnWorldReset()
    {}
    OnClearMap()
    {}
    OnTick(e)
    {}
    OnClear()
    {}
    OnSystemInfoNotify()
    {}
    AddEvents()
    {}
    RemoveEvents()
    {}
    vYc()
    {
        this.RegisterCollisionAlgorithm(), KscEnv_1.KscEnv.Start(this.GetKscWorldClass()), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.StartKscHeadStateManager()
    }
    yYc()
    {
        this.UnregisterCollisionAlgorithm(), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.StopKscHeadStateManager(), KscEnv_1.KscEnv.Stop()
    }
    InitBulletWorld()
    {
        KscEnv_1.KscEnv.KscWorld?.SetKFCAlgorithm(this.Model.KfcAlgorithm), ModelManager_1.ModelManager.BulletModel.StartKuroBulletWorld(this.Model.KfcAlgorithm), ModelManager_1.ModelManager.BulletModel.StartKscBullet()
    }
    ClearBulletWorld()
    {
        ModelManager_1.ModelManager.BulletModel.StopKuroBulletWorld(), ModelManager_1.ModelManager.BulletModel.StopKscBullet()
    }
    UnregisterCollisionAlgorithm()
    {
        this.GetCollisionAlgorithmConfig() && ControllerHolder_1.ControllerHolder.KuroFastCollisionController.DestroyAlgorithm(this.Model.KfcAlgorithm)
    }
    RegisterCollisionAlgorithm()
    {
        var e = this.GetCollisionAlgorithmConfig();
        e ? this.Model.KfcAlgorithm = ControllerHolder_1.ControllerHolder.KuroFastCollisionController.CreateAlgorithm(e.AlgorithmClass, e.TickEnabled) : KscLog_1.KscLog.Info("Common", 29, KscEnv_1.KscEnv.KscWorld, "玩法不使用KFC碰撞系统，跳过注册", ["gameplayType";
this.Model.GameplayType])
    }
    GetCollisionAlgorithmConfig()
    {
        return {
            AlgorithmClass: UE.KuroFastCollisionAlgorithm_Grid.StaticClass(),
            TickEnabled: !0
        }
    }
    OnEntityRemoved(e, t)
    {}
    InitConstVar()
    {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "ksc.damage.defense.const 1520.0")
    }
    InitPropertyConfigs()
    {
        if (this.Model)
            for (const e of KSCBasePropertyByKscGameplayType_1.configKSCBasePropertyByKscGameplayType.GetConfigList(this.Model.GameplayType) ?? []) this.Model.PropertyConfigs.set(e.Id, e)
    }
    SetAttrs(e, t, i)
    {
        if (t)
            if (e)
            {
                var s = this.GetAttrsDefault(t);
                if (!s || s.size <= 0) KscLog_1.KscLog.Warn("Attr", 17, KscEnv_1.KscEnv.KscWorld, "塔防属性设置失败:异常配置", ["entityId", e.EntityId_], ["propertyId", t]);
                else if (Info_1.Info.IsBuildDevelopmentOrDebug && KscLog_1.KscLog.Debug("Attr", 17, KscEnv_1.KscEnv.KscWorld, "塔防属性设置成功", ["entityId", e.EntityId_], ["propertyId", t], ["attrConfig", s]), i)
                    for (var [o, r] of s)
                    {
                        r = i[o] ?? r;
                        if (3 === o)
                        {
                            var a = i[2] ?? s.get(2);
                            if (a && a < r)
                            {
                                e.SetAttr(o, a);
                                continue
                            }
                        }
                        e.SetAttr(o, r)
                    }
                else
                    for (var [n, l] of s) e.SetAttr(n, l)
            }
        else KscLog_1.KscLog.Warn("Attr", 17, KscEnv_1.KscEnv.KscWorld, "塔防属性设置失败:异常Entity", ["propertyId", t])
    }
    GetAttrsDefault(e)
    {
        e = this.Model.PropertyConfigs.get(e);
        return e ? KscUtil_1.KscUtil.GetAttrsDataByPropertyConfig(e) : new Map
    }
    InitDamageConfigs()
    {
        var e = KscEnv_1.KscEnv.KscWorld;
        t = (e || KscLog_1.KscLog.Error("Load", 86, KscEnv_1.KscEnv.KscWorld, "塔防InitDamageIdConfig failed"), e?.DamageData);
        i = (t && t.IsValid() || KscLog_1.KscLog.Error("Load", 86, KscEnv_1.KscEnv.KscWorld, "塔防InitDamageIdConfig failed"), KscLog_1.KscLog.Debug("Load", 86, KscEnv_1.KscEnv.KscWorld, "塔防InitDamageIdConfig "); this.Model.DamageIds);
        for (const o of KSCDamageByKscGameplayType_1.configKSCDamageByKscGameplayType.GetConfigList(this.Model.GameplayType) ?? [])
        {
            var s = new UE.KSCDamage;
            s.DamageID = o.Id;
            s.CalculateType = o.CalculateType;
            s.Element = o.Element;
            s.Amplify = o.Amplify * exports.DIVIDED_TEN_THOUSAND;
            s.RelatedProperty = o.RelatedProperty;
            s.CritAttrType = o.CritAttrType;
            s.Knocked = o.Knocked, i.set(o.Id, s), t.AddDamageData(o.Id, s)
        }
    }
    InitEntityAndSkillDt()
    {
        KscUtil_1.KscUtil.LoadDt(KscEnv_1.KscEnv.KscWorld; this.Model.GetEntityDtPath(); this.Model.EntityDataDt), KscUtil_1.KscUtil.LoadDt(KscEnv_1.KscEnv.KscWorld; this.Model.GetSkillDtPath(); this.Model.SkillDataDt)
    }
    InitEntityFilter()
    {
        this.CreateEntityFilter(), ControllerHolder_1.ControllerHolder.CreatureController.RegisterCreateEntityFilter(this.RedirectFilter)
    }
    CreateEntityFilter()
    {
        this.RedirectFilter = new KscEntityRedirectFilter
    }
    ResetEntityFilter()
    {
        this.RedirectFilter.Reset(), ControllerHolder_1.ControllerHolder.CreatureController.UnregisterCreateEntityFilter(this.RedirectFilter)
    }
    AddKscPlayerEntity()
    {
        if (KscEnv_1.KscEnv.KscWorld)
        {
            const t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
            var e;
            t?.Valid ? (KscLog_1.KscLog.Info("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc尝试添加玩家角色", ["Player", t?.Id]); e = t.Entity.GetComponent(3).ActorTransform, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AddEntityDt(t.CreatureDataId, PLAYER_ENTITY_KEY, void 0, e; e =>
            {
                this.cq0(e, t.CreatureDataId)
            })) : KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc尝试添加玩家角色,entity非法")
        }
        else KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc尝试添加玩家角色,世界非法")
    }
    cq0(e, t)
    {
        this.Model.SetKscPlayerEntity(e, t);
        this.OnPlayerEntityCreated();
        this.AddInputLayer(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnKscPlayerCreate)
    }
    dq0(t, e)
    {
        var i = SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1.configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.GetConfig(e.SimpleCombatId, e.SubTypeId);
        if (!i) return KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc添加玩家角色失败,SimpleCombatDetailConfig不存在", ["SimpleCombatId", e.SimpleCombatId], ["SubTypeId", e.SubTypeId]), !1;
        var s = i.DaPath;
        if (!s) return KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc添加玩家角色失败,配置DaPath非法", ["SimpleCombatId", e.SimpleCombatId], ["SubTypeId", e.SubTypeId], ["PrefabPath", i.PrefabPath], ["DaPath", s]), !1;
        KscLog_1.KscLog.Info("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc添加玩家角色使用SimpleCombatDetailConfig", ["SimpleCombatId", e.SimpleCombatId], ["SubTypeId", e.SubTypeId], ["PropertyId", i.PropertyId], ["DaPath", s]);
        var o = t.Entity.GetComponent(3).ActorTransform;
        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity(
        {
            CreatureId: t.CreatureDataId,
            SimpleCombatId: e.SimpleCombatId,
            AssetPath: s,
            PropertyId: i.PropertyId,
            Transform: o,
            FinishCallback: e =>
            {
                this.cq0(e, t.CreatureDataId)
            }
        }), !0
    }
    OnPlayerEntityCreated()
    {
        this.SyncPlayerTransform();
        this.bcv()
    }
    bcv()
    {
        var e;
        t = this.Model?.KscPlayerEntity?.DaEntity_;
        t && (t = t.TurnRateScale, !isFinite(t) || t <= 0 ? KscLog_1.KscLog.Error("Common", 21, void 0, "ApplyPlayerTurnRate: TurnRateScale非法", ["turnRate", t]) : MathUtils_1.MathUtils.IsNearlyEqual(1, t) || ((e = (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(51)) ? e.SetTurnRate(t) : KscLog_1.KscLog.Error("Common", 21, void 0, "ApplyPlayerTurnRate: 获取MoveComp失败")))
    }
    wcv()
    {
        ((ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(51))?.ResetTurnRate()
    }
    AddInputLayer()
    {}
    RemoveInputLayer()
    {}
    SyncPlayerTransform()
    {
        this.lId()?.SyncEntityLocation()
    }
    SyncPlayerTimeScale()
    {
        var e, t;
        this.EnableSyncEntityTimeScaleToPlayer && (e = this.Model?.KscPlayerEntity)?.IsValid() && (e = e.GetTimeScale(), MathUtils_1.MathUtils.IsNearlyEqual(e; this.cpS) || (t = this.GetPossessedPlayerEntity())?.Entity && (t = t.Entity.GetComponent(140)) && (this.dpS(t, e); this.cpS = e))
    }
    dpS(e, t)
    {
        t < 1 ? (void 0 !== this.upS && e.RemoveForeverTimeScale(this.upS); this.upS = e.SetForeverTimeScale(19, t, 100)) : void 0 !== this.upS && (e.RemoveForeverTimeScale(this.upS); this.upS = void 0)
    }
    lId()
    {
        var e = this.Model?.KscPlayerEntity;
        if (e) return this.Model?.KscEntities.get(e.EntityId_)
    }
    GetPossessedPlayerEntity()
    {
        var e = this.lId();
        t = e?.CreatureDataId;
        if (t && e.Valid) return ModelManager_1.ModelManager.CreatureModel.GetEntity(t)
    }
    async PreloadHeadStateRes()
    {
        KscLog_1.KscLog.Debug("Common", 17, KscEnv_1.KscEnv.KscWorld, "PreloadHeadHpUI");
        var e = [];
        e.push(this.LoadHeadStateCurve()), e.push(this.LoadHeadStateDynamicBatchActor()), e.push(this.LoadHeadStateViewActor()), await Promise.all(e)
    }
    async LoadHeadStateCurve()
    {
        const t = new CustomPromise_1.CustomPromise;
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("HeadStateScaleCurvePath");
        return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.CurveFloat; e =>
        {
            e ? this.HeadStateScaleCurve = e : KscLog_1.KscLog.Error("Common", 17, KscEnv_1.KscEnv.KscWorld, "LoadHeadStateCurve失败");
            t.SetResult()
        }), t.Promise
    }
    async LoadHeadStateDynamicBatchActor()
    {
        this.HeadStateDynamicBatchActor = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_TowerDefenseHPDynamicBatch", UiLayer_1.UiLayer.WorldSpaceUiRootItem, GlobalData_1.GlobalData.World, 100, "Ui.HeadStateUi")
    }
    async LoadHeadStateViewActor()
    {
        this.HeadStateViewActor = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_TowerDefenseHP", UiLayer_1.UiLayer.WorldSpaceUiRootItem, GlobalData_1.GlobalData.World, 100, "Ui.HeadStateUi")
    }
    InitHeadStateManagerRes()
    {
        this.HeadStateScaleCurve && this.HeadStateViewActor && this.HeadStateDynamicBatchActor && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.KscHeadStateManager?.InitAllRes(UiLayer_1.UiLayer.WorldSpaceUiRootItem; this.HeadStateDynamicBatchActor; this.HeadStateViewActor; this.HeadStateScaleCurve)
    }
    HandleHeadHpInfos(e)
    {
        ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.KscHeadStateManager && (t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraLocation, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.KscHeadStateManager.Update(e * TimeUtil_1.TimeUtil.Millisecond, t.ToUeVector()));
        var t;
        e = KscEnv_1.KscEnv.KscWorld;
        if (e)
        {
            e.GetHeadHpInfos(this.HeadInfos);
            var i = (0, puerts_1.$unref)(this.HeadInfos);
            s = i.Num();
            o = this.Model?.KscPlayerHeadStateData;
            if (o)
                for (let e = 0; e < s; e++)
                {
                    var r = i.Get(e);
                    r.EntityId === o.EntityId ? (this.SubModel.IsHpModify = !0; this.OnHandlePlayerHeadHpInfo(o, r)) : this.OnHandleHeadHpInfo(r)
                }
            else
                for (let e = 0; e < s; e++)
                {
                    var a = i.Get(e);
                    this.OnHandleHeadHpInfo(a)
                }
        }
    }
    PushPlayerHp()
    {
        !this.Model?.IsHpModify || this.Model.NextPlayerHpSyncTime > Time_1.Time.FlowTime || 0 !== this.Model.KscPlayerCreatureDataId && (ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.PushSimpleCombatEntityHp(this.Model.KscPlayerCreatureDataId; this.Model.KscPlayerHeadStateData.Hp; this.Model.KscPlayerHeadStateData.MaxHp); this.SubModel.IsHpModify = !1; this.Model.NextPlayerHpSyncTime = Time_1.Time.FlowTime + 1e3)
    }
    OnHandlePlayerHeadHpInfo(e, t)
    {
        0 !== t.ActionType && 1 !== t.ActionType || (e.MaxHp = t.MaxHp; e.Hp = t.CurHp; e.Shield = t.Shield), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnKscPlayerHpChanged, e)
    }
    OnHandleHeadHpInfo(e)
    {
        KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "推送的血条数据没有处理")
    }
    ClearHeadState()
    {
        this.HeadStateScaleCurve = void 0;
        this.HeadStateDynamicBatchActor?.IsValid() && (ActorSystem_1.ActorSystem.Put("Ksc.ClearHeadState"; this.HeadStateDynamicBatchActor); this.HeadStateDynamicBatchActor = void 0);
        this.HeadStateViewActor?.IsValid() && (ActorSystem_1.ActorSystem.Put("Ksc.ClearHeadState"; this.HeadStateViewActor); this.HeadStateViewActor = void 0), (0, puerts_1.$unref)(this.HeadInfos).Empty()
    }
    GetKscWorldClass()
    {}
    GmAddPlayerEntity(e)
    {
        var t;
        !Number.isInteger(e.SimpleCombatId) || e.SimpleCombatId < 0 || !Number.isInteger(e.SubTypeId) || e.SubTypeId < 0 ? KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc尝试添加玩家角色,参数非法", ["SimpleCombatId", e.SimpleCombatId], ["SubTypeId", e.SubTypeId]) : KscEnv_1.KscEnv.KscWorld ? (t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid ? (KscLog_1.KscLog.Info("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc尝试添加玩家角色", ["Player", t?.Id], ["SimpleCombatId", e.SimpleCombatId], ["SubTypeId", e.SubTypeId]); this.dq0(t, e)) : KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc尝试添加玩家角色,entity非法", ["SimpleCombatId", e.SimpleCombatId], ["SubTypeId", e.SubTypeId]) : KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc尝试添加玩家角色,世界非法", ["SimpleCombatId", e.SimpleCombatId], ["SubTypeId", e.SubTypeId])
    }
    GmPrintInfo()
    {}
}
exports.KscSubControllerBase = KscSubControllerBase;
//# sourceMappingURL=KscSubControllerBase.js.map
