"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PotatoSubController = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
KSCDamageByKscGameplayType_1 = require("../../../Core/Define/ConfigQuery/KSCDamageByKscGameplayType");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
InputController_1 = require("../../Input/InputController");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
GamepadController_1 = require("../../Module/Gamepad/GamepadController");
KscData_1 = require("../KscData");
KscEnv_1 = require("../KscEnv");
KscLog_1 = require("../KscLog");
KscSubControllerBase_1 = require("../KscSubControllerBase");
PotatoEntityRedirectFilter_1 = require("./PotatoEntityRedirectFilter");
PotatoSubModel_1 = require("./PotatoSubModel");
PLAYER_DEATH_FORCE_FEEDBACK_PATH = "/Game/Aki/Data/SimpleCombat/3_4Potato/Player/PlayerDeath_ForceFeedback.PlayerDeath_ForceFeedback";
MULTI_RELATED_DAMAGE = 6;
ITEM_HEAL = 8;
PROPERTY_MIN = -2147483648;
PROPERTY_MAX = 2147483647;
class PotatoSubController extends KscSubControllerBase_1.KscSubControllerBase
{
    constructor()
    {
        super(...arguments);
        this.gAd = void 0;
        this.ECp = 0;
        this.EYc = new PotatoEntityRedirectFilter_1.PotatoEntityRedirectFilter;
        this.j3 = void 0;
        this.Jl0 = !1;
        this.dZr = void 0;
        this.cBe = void 0;
        this.evv = void 0;
        this.IyC = () =>
        {
            this.dwC()
        };
        this.mcC = e =>
        {
            3 === e && (this.ECp++, KscEnv_1.KscEnv.KscWorld?.SetWorldAttr(3; this.ECp); this.mMp(); this.Jl0 = ModelManager_1.ModelManager.KurotatoModel.GetIsSpecialWave(); this.Jl0) && KscLog_1.KscLog.Debug("Common", 17, KscEnv_1.KscEnv.KscWorld, "Potato 进入隐藏Boss关")
        }
    }
    OnInit()
    {
        super.OnInit();
        this.EnableSyncEntityTimeScaleToPlayer = !0
    }
    CreateModel()
    {
        this.SubModel = new PotatoSubModel_1.PotatoSubModel
    }
    GetModel()
    {
        return this.SubModel
    }
    IsTargetMap(e)
    {
        return 51 === e
    }
    InitConstVar()
    {
        super.InitConstVar();
        var e = ModelManager_1.ModelManager.KurotatoModel.GetActivityId();
        e = ConfigManager_1.ConfigManager.KurotatoConfig?.GetActivityConfig(e)?.DamageDefenseConst;
        e = StringUtils_1.StringUtils.Format("ksc.damage.defense.const {0}", e?.toString() ?? "20");
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, e), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "fx.Niagara.SystemSimulation.AllowASync 0")
    }
    InitPropertyConfigs()
    {
        super.InitPropertyConfigs();
        var e = this.GetModel();
        for (const t of ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty()) t.Min > PROPERTY_MIN && e.PropertyLowerBoundMap.set(t.Id, t.Min), t.Max < PROPERTY_MAX && e.PropertyUpperBoundMap.set(t.Id, t.Max)
    }
    OnInitMap()
    {
        this.EnableSyncEntityTimeScaleToPlayer = !0;
        var e = new UE.DamageConfig;
        e.PcFontSizeScale = .6;
        e.MobileFontSizeScale = .9;
        e.MaxDamagePerFrame = 1, ControllerHolder_1.ControllerHolder.DamageUiController.SetUeDamageConfig(e, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 21, "PotatoSubController OnInitMap")
    }
    OnMapLoaded()
    {
        this.tvv();
        this.InitBulletWorld();
        var e = ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld();
        if (e)
        {
            var t, o, r, a;
            s = ModelManager_1.ModelManager.KurotatoModel.GetActivityConfig();
            for ([t, o] of s.BulletCountMax) e.SetBulletGroupMaxCountSingle(t, o);
            for ([r, a] of s.CameraShake) e.RegisterCameraShakeConfig(r, a);
            e.SetCameraShakeCooldown(s.CameraShakeCd), e.RegisterBulletActionClassByTag(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(-1077252969), UE.ActionInitExplosionBulletPTT.StaticClass())
        }
        var s = ResourceSystem_1.ResourceSystem.Load(PotatoSubModel_1.PotatoSubModel.BulletDtPath, UE.DataTable);
        n = (s?.IsValid() ? this.GetModel().BulletDataTable = s : Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 21, "加载子弹DT失败"), ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld());
        n = (n && s && n.AddCommonBulletDataTable(s), KscEnv_1.KscEnv.KscWorld);
        s = ResourceSystem_1.ResourceSystem.Load(PotatoSubModel_1.PotatoSubModel.HitContextTextDaPath, UE.DataAsset);
        n && s && n.SetHitContextTextData(s)
    }
    OnWorldDone()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 21, "PotatoSubController OnWorldDone");
        var e;
        t = ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld();
        o = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        o?.Valid ? (e = o.Entity.GetComponent(3).ActorLocation, t?.EnableFlatGroundByAbovePoint(e); this.gAd = o; this.dZr = o.Entity.GetComponent(232); this.cBe = o.Entity.GetComponent(46)) : KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc找不到玩家角色,未设置地面坐标");
        this.j3 = TimerSystem_1.TimerSystem.Forever(e =>
        {
            this.gMp();
            this.V7v()
        }, 1e3)
    }
    OnWorldReset()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 21, "PotatoSubController OnWorldReset"), void 0 !== this.j3 && (TimerSystem_1.TimerSystem.Remove(this.j3); this.j3 = void 0);
        this.ClearBulletWorld();
        this.evv = void 0;
        this.gAd = void 0;
        this.dZr = void 0;
        this.cBe = void 0;
        this.ECp = 0
    }
    OnClearMap()
    {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "ksc.damage.defense.const 1520.0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "fx.Niagara.SystemSimulation.AllowASync 1")
    }
    AddEvents()
    {
        super.AddEvents(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC)
    }
    RemoveEvents()
    {
        super.RemoveEvents(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC)
    }
    OnSystemInfoNotify()
    {
        var e, t;
        o = ConfigManager_1.ConfigManager.KurotatoConfig.GetLevelConfig(ModelManager_1.ModelManager.KurotatoModel.GetCurLevelId());
        o && ((e = UE.NewObject(UE.KSC_DA_WorldBoundsRound.StaticClass())).WorldRadius = o.BoundRadius; t = (o = o.BoundCenter)[2]; e.WorldCenterOffset = new UE.VectorDouble(o[0], o[1], t); e.GroundPositionZ = t, KscEnv_1.KscEnv.KscWorld?.SetWorldBounds(e))
    }
    OnEntityRemoved(e, t)
    {
        var o, r;
        a = this.Model.GetLogicProxy(e.CreatureDataId);
        for ([o, r] of this.GetModel().WeaponKscEntityMap)
            if (r.EntityId_ === a)
            {
                this.GetModel().WeaponKscEntityMap.delete(o);
                break
            } this.GetModel().DamageMap.delete(e.CreatureDataId);
        var s = this.GetModel().GetEntity(e.CreatureDataId);
        if (s)
        {
            1 === s.EntityType ? this.NotifyMonsterUpdate(s.ConfigId, a, !1) : 5 === s.EntityType && this.NotifyStructureUpdate(s.ConfigId, a, !1);
            var n = Protocol_1.Aki.Protocol.RWc.create();
            i = Protocol_1.Aki.Protocol.Gks.create();
            i = (i.X = e.Location.X; i.Y = e.Location.Y; i.Z = e.Location.Z; n.DJc = i, FNameUtil_1.FNameUtil.GetDynamicFName(e.ReasonName.toString()));
            switch (i)
            {
                case KscData_1.KscEntityRemoveReason.Dead:
                    2 === s.EntityType ? (_ = Protocol_1.Aki.Protocol.dJg.create(); n.dJg = _; this.bwv(); this.Fom()) : 5 === s.EntityType ? n.lN0 = Protocol_1.Aki.Protocol.lN0.create() : ((_ = Protocol_1.Aki.Protocol.uJg.create()).F4n = e.KillerId; n.uJg = _);
                    break;
                case KscData_1.KscEntityRemoveReason.Coin:
                    var _ = Protocol_1.Aki.Protocol.cJg.create();
                    n.cJg = _;
                    break;
                default:
                    return void(Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 21, "移除Potato实体失败: 未处理移除原因", ["creatureDataId", e.CreatureDataId], ["reasonName", e.ReasonName]))
            }
            t[e.CreatureDataId] = n
        }
    }
    Fom()
    {
        TimerSystem_1.TimerSystem.Next(() =>
        {
            KscLog_1.KscLog.Debug("Common", 21, KscEnv_1.KscEnv.KscWorld, "角色死亡清理所有实体");
            var e = [];
            this.GetModel().GetAllEntities(e);
            for (const t of e) 1 === t.EntityType ? ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(t.Uid, 0) : 4 !== t.EntityType && 3 !== t.EntityType && 5 !== t.EntityType || ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(t.Uid, 4)
        })
    }
    bwv()
    {
        Info_1.Info.IsInGamepad() && ResourceSystem_1.ResourceSystem.LoadAsync(PLAYER_DEATH_FORCE_FEEDBACK_PATH, UE.KuroForceFeedbackEffect; e =>
        {
            e && GamepadController_1.GamepadController.PlayKuroForceFeedback(e, void 0, !1, !1, !1, "PotatoPlayerDeath")
        })
    }
    CreateEntityFilter()
    {
        this.RedirectFilter = this.EYc
    }
    GetPossessedPlayerEntity()
    {
        return this.gAd
    }
    AddInputLayer()
    {
        var e, t;
        return this.BMd() && this.RemoveInputLayer(), (e = InputController_1.InputController.CreateInputLayer(14)) ? ((t = this.GetPossessedPlayerEntity()) ? InputController_1.InputController.AddInputLayer(t.Id, e) : KscLog_1.KscLog.Error("Input", 21, KscEnv_1.KscEnv.KscWorld, "Potato输入层加入异常,无法绑定实体"), !0) : (KscLog_1.KscLog.Error("Input", 21, KscEnv_1.KscEnv.KscWorld, "Potato输入层加入异常"), !1)
    }
    RemoveInputLayer()
    {
        var e = this.BMd();
        return e ? (InputController_1.InputController.RemoveInputLayer(e), e.Clear(), !0) : (KscLog_1.KscLog.Error("Input", 21, KscEnv_1.KscEnv.KscWorld, "Potato输入层移除异常"), !1)
    }
    BMd()
    {
        var e = this.GetPossessedPlayerEntity();
        if (e) return InputController_1.InputController.GetInputLayer(e.Id, 14)
    }
    AddKscPlayerEntity()
    {
        this.AddInputLayer()
    }
    OnPlayerEntityCreated()
    {
        super.OnPlayerEntityCreated();
        var e = this.GetModel();
        e.KscPlayerEntityId = e.KscPlayerEntity?.EntityId_ ?? 0
    }
    SyncPlayerTransform()
    {
        var e;
        this.GetModel().KscPlayerEntity && this.gAd?.Valid && (e = this.gAd.Entity.GetComponent(3).Actor.D_GetTransform(); this.GetModel().KscPlayerEntity?.SetTransformByWorld(e))
    }
    OnWeaponCreated(e, t)
    {
        this.GetModel().WeaponKscEntityMap.set(t, e);
        this.OnSummonedCreated(e, !0)
    }
    OnSummonedCreated(e; t = !1)
    {
        var o;
        r = this.GetModel();
        r.KscPlayerEntity ? ((o = e.GetMoveComponent()) && o.IsA(UE.KSC_Move_Around.StaticClass()) && o.SetAroundTarget(r.KscPlayerEntity), t && this.dwC()) : KscLog_1.KscLog.Error("Load", 17, e, "设置武器主人时玩家还未创建")
    }
    dwC()
    {
        var e = this.GetModel();
        t = [];
        for (const s of ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData())
        {
            var o = e.WeaponKscEntityMap.get(s.IncId);
            o && t.push(o)
        }
        var r = t.length;
        if (!(r <= 0))
            for (let e = 0; e < r; e++)
            {
                var a = t[e].GetMoveComponent();
                a && a.IsA(UE.KSC_Move_Around.StaticClass()) && a.SetIndexInfo(r, e)
            }
    }
    OnHandlePlayerHeadHpInfo(e, t)
    {
        super.OnHandlePlayerHeadHpInfo(e, t);
        this.Jl0 && e.Hp <= 1 && (this.Jl0 = !1, KscLog_1.KscLog.Debug("Common", 17, KscEnv_1.KscEnv.KscWorld, "Potato 广播玩家剩1血事件"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoPlayerOneHpLeft))
    }
    GmPrintInfo()
    {
        var e = this.GetModel();
        t = ["[ksc]Potato玩法"];
        t.push(`玩家 EntityId:${e.KscPlayerEntityId}, 服务端Id:` + e.KscPlayerCreatureDataId);
        for (const s of e.WeaponKscEntityMap.values())
        {
            var o = s.EntityId_;
            t.push(`武器 EntityId:${o}, 服务端Id:` + e.GetEntityCreatureId(o))
        }
        t.push("-------------------");
        var r;
        a = t.join("\n");
        KscLog_1.KscLog.Debug("Common", 21, void 0, a), UE.KuroStaticLibrary.IsEditor(GlobalData_1.GlobalData.World) && (r = GlobalData_1.GlobalData.World.GetWorld()) && UE.KismetSystemLibrary.PrintString(r, a, !0, !1, new UE.LinearColor(0, .66, 1, 1), 10)
    }
    InitDamageConfigs()
    {
        var e;
        t = KscEnv_1.KscEnv.KscWorld;
        o = (t || KscLog_1.KscLog.Error("Load", 21, KscEnv_1.KscEnv.KscWorld, "Potato InitDamageIdConfig failed"), t?.DamageData);
        o && o.IsValid() || KscLog_1.KscLog.Error("Load", 21, KscEnv_1.KscEnv.KscWorld, "Potato InitDamageIdConfig failed"), KscLog_1.KscLog.Debug("Load", 21, KscEnv_1.KscEnv.KscWorld, "Potato InitDamageIdConfig");
        for (const r of KSCDamageByKscGameplayType_1.configKSCDamageByKscGameplayType.GetConfigList(this.Model.GameplayType)) r.CalculateType === MULTI_RELATED_DAMAGE ? ((e = new UE.KSCDamage).DamageID = r.Id; e.Knocked = r.Knocked; e.CalculateType = r.CalculateType; e.Element = r.Element; e.CritAttrType = r.CritAttrType, 0 < r.Amplify && e.RelatedInfos.Add(new UE.KSCDamageRelated(r.Amplify * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, r.RelatedProperty, r.MainDamageType, r.SubDamageType)), 0 < r.Amplify1 && e.RelatedInfos.Add(new UE.KSCDamageRelated(r.Amplify1 * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, r.RelatedProperty1, r.MainDamageType1, r.SubDamageType1)), 0 < r.Amplify2 && e.RelatedInfos.Add(new UE.KSCDamageRelated(r.Amplify2 * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, r.RelatedProperty2, r.MainDamageType2, r.SubDamageType2)), 0 < r.Amplify3 && e.RelatedInfos.Add(new UE.KSCDamageRelated(r.Amplify3 * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, r.RelatedProperty3, r.MainDamageType3, r.SubDamageType3)), o.AddDamageData(r.Id, e)) : ((e = new UE.KSCDamage).DamageID = r.Id; e.CalculateType = r.CalculateType; e.Element = r.Element; e.Amplify = r.Amplify * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND; e.RelatedProperty = r.RelatedProperty; r.CalculateType === ITEM_HEAL && e.RelatedInfos.Add(new UE.KSCDamageRelated(0, 0, r.MainDamageType, 0)); e.CritAttrType = r.CritAttrType, o.AddDamageData(r.Id, e))
    }
    SetAttrs(t, e, o)
    {
        if (t)
        {
            Info_1.Info.IsBuildDevelopmentOrDebug && KscLog_1.KscLog.Debug("Attr", 21, KscEnv_1.KscEnv.KscWorld, "Potato 属性设置成功", ["entityId", t.EntityId_], ["propertyId", e]);
            var r = this.SubModel?.KscEntities.get(t.EntityId_);
            if (o && r)
            {
                var a = Math.max(1, o[2] ?? 0);
                s = t.GetSkillComp()?.AttrSet_;
                if (s)
                {
                    s.Attrs_.Empty(), s.SourceAttrs_.Empty();
                    var n, i, _, l;
                    v = this.GetModel();
                    for ([n, i] of v.PropertyUpperBoundMap) s.AddUpperBoundLocker(n, i);
                    for ([_, l] of v.PropertyLowerBoundMap) s.AddLowerBoundLocker(_, l)
                }
                for (const d of Object.keys(o))
                {
                    var c = Number(d);
                    let e = o[c];
                    2 === c ? (e = a; r.SetAttr(c, e)) : 3 === c ? e = Math.min(a, e) : r.SetAttr(c, e);
                    t.SetAttr(c, e)
                }
            }
            else KscLog_1.KscLog.Error("Attr", 21, KscEnv_1.KscEnv.KscWorld, "属性没有下发", ["entityId", t.EntityId_])
        }
        else KscLog_1.KscLog.Warn("Attr", 17, KscEnv_1.KscEnv.KscWorld, "Potato属性设置失败:异常Entity", ["propertyId", e])
    }
    mMp()
    {
        for (const e of this.GetModel().WeaponKscEntityMap.values()) e.SetAttr(225, 0)
    }
    gMp()
    {
        var e, t, o;
        r = {};
        let a = !1;
        for ([e, t] of this.GetModel().DamageMap)
        {
            var s = this.GetModel().GetKscEntityHandle(e);
            s?.Valid && (s = s.KscEntity?.GetSkillComp()?.AttrSet_?.Attrs_) && (s = s.Get(225) ?? 0) !== t && (this.GetModel().DamageMap.set(e, s), r[e] = s; a = !0)
        }
        a && ((o = Protocol_1.Aki.Protocol.fgp.create()).Mgp = r, Net_1.Net.Send(29411, o))
    }
    V7v()
    {
        var e = KscEnv_1.KscEnv.KscWorld?.GetWorldAttr(9) ?? 0;
        0 < e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 21, "SyncGoldGrowth", ["goldGrowth", e]), KscEnv_1.KscEnv.KscWorld?.SetWorldAttr(9, 0), ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoGoldAdd(e))
    }
    PushPlayerHp()
    {}
    NotifyMonsterUpdate(e, t, o)
    {
        3 === ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterRiskType(e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoBossTrackedMarkerUpdate, t, o)
    }
    NotifyStructureUpdate(e, t, o)
    {
        "Tree" === ConfigManager_1.ConfigManager.KurotatoConfig.GetStructureConfigById(e)?.Type && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoTreasureBoxTrackedMarkerUpdate, t, o)
    }
    ExecSkillDodge()
    {
        var e = this.SubModel.KscPlayerEntity;
        e && this.dZr && this.cBe && (this.evv ? this.dZr.IsSkillInCd(700105) || (this.cBe.BeginSkillAsync(700105), e.ApplyBuffSelf(this.evv)) : KscLog_1.KscLog.Error("Common", 21, void 0, "ExecSkillDodge: DodgeBuffDa未预加载"))
    }
    async tvv()
    {
        var e = 950100219;
        try
        {
            var t = (await ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.LoadBuffAssets([String(e)])).get(e);
            t ? this.evv = t : KscLog_1.KscLog.Error("Common", 21, void 0, "PreloadDodgeBuffAsync: Buff资源加载失败", ["buffId", e])
        }
        catch (e)
        {
            KscLog_1.KscLog.Error("Common", 21, void 0, "PreloadDodgeBuffAsync: 异常 " + e)
        }
    }
}
exports.PotatoSubController = PotatoSubController;
//# sourceMappingURL=PotatoSubController.js.map
