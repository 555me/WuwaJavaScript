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
KscData_1 = require("../KscData");
KscEnv_1 = require("../KscEnv");
KscLog_1 = require("../KscLog");
KscSubControllerBase_1 = require("../KscSubControllerBase");
ActivityPlayerHpHandle_1 = require("./ActivityPlayerHpHandle");
PotatoEntityRedirectFilter_1 = require("./PotatoEntityRedirectFilter");
PotatoSubModel_1 = require("./PotatoSubModel");
attrId = [1, 2, 13, 3, 4, 7, 8, 9, 10, 190, 117, 119, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 99, 100, 101, 102, 103, 104, 105, 106, 44, 45, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151];
MULTI_RELATED_DAMAGE = 6;
class PotatoSubController extends KscSubControllerBase_1.KscSubControllerBase
{

    constructor()
    {

        super(...arguments);
        this.gAd = void 0;
        this.jgp = 0;
        this.EYc = new PotatoEntityRedirectFilter_1.PotatoEntityRedirectFilter;
        this.xem = new ActivityPlayerHpHandle_1.ActivityPlayerHpHandle;
        this.j3 = void 0;
        this.IyC = () =>
        {

            this.dwC()
        };
        this.mcC = e =>
        {

            3 === e && (this.jgp++, KscEnv_1.KscEnv.KscWorld?.SetWorldAttr(3; this.jgp); this.Typ())
        }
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
    OnInit()
    {

        var e = ModelManager_1.ModelManager.KurotatoModel.GetActivityId();
        e = ConfigManager_1.ConfigManager.KurotatoConfig?.GetActivityConfig(e)?.DamageDefenseConst;
        e = StringUtils_1.StringUtils.Format("ksc.damage.defense.const {

            0
        }
        ",e?.toString()??"
        20 ");
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, e)
    }
    OnClear()
    {

        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "ksc.damage.defense.const 1520.0")
    }
    OnInitMap()
    {

        var e = new UE.DamageConfig;
        e.PcFontSizeScale = .6;
        e.MobileFontSizeScale = .9;
        e.MaxDamagePerFrame = 1, ControllerHolder_1.ControllerHolder.DamageUiController.SetUeDamageConfig(e, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 20, "PotatoSubController OnInitMap")
    }
    OnMapLoaded()
    {

        this.InitBulletWorld();
        var e = ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld();
        e = (e && e.RegisterBulletActionClassByTag(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(-1077252969), UE.ActionInitExplosionBulletPTT.StaticClass()), ResourceSystem_1.ResourceSystem.Load(PotatoSubModel_1.PotatoSubModel.BulletDtPath, UE.DataTable));
        t = (e?.IsValid() ? this.GetModel().BulletDataTable = e : Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 20, "加载子弹DT失败"), ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld());
        t && e && t.AddCommonBulletDataTable(e)
    }
    OnWorldDone()
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 20, "PotatoSubController OnWorldDone");
        var e;
        t = ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld();
        r = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        t = (r?.Valid ? (e = r.Entity.GetComponent(3).ActorLocation, t?.EnableFlatGroundByAbovePoint(e); this.gAd = r) : KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "Ksc找不到玩家角色,未设置地面坐标"); this.xem.Init(); this.GetModel().KscPlayerHeadStateData);
        t && this.xem.OnPlayerHpChange(t);
        this.j3 = TimerSystem_1.TimerSystem.Forever(e =>
        {

            this.Ryp()
        }, 1e3)
    }
    OnWorldReset()
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 20, "PotatoSubController OnWorldReset"), void 0 !== this.j3 && (TimerSystem_1.TimerSystem.Remove(this.j3); this.j3 = void 0);
        this.ClearBulletWorld();
        this.gAd = void 0;
        this.jgp = 0;
        this.xem.Clear()
    }
    AddEvents()
    {

        super.AddEvents(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC)
    }
    RemoveEvents()
    {

        super.RemoveEvents(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC)
    }
    OnEntityRemoved(e, t)
    {

        var r, o;
        a = this.Model.GetLogicProxy(e.CreatureDataId);
        for ([r, o] of this.GetModel().WeaponKscEntityMap)
            if (o.EntityId_ === a)
            {

                this.GetModel().WeaponKscEntityMap.delete(r);
                break
            } this.GetModel().DamageMap.delete(e.CreatureDataId);
        var s = this.GetModel().GetEntity(e.CreatureDataId);
        if (s)
        {

            var n = Protocol_1.Aki.Protocol.RWc.create();
            i = Protocol_1.Aki.Protocol.Gks.create();
            i = (i.X = e.Location.X; i.Y = e.Location.Y; i.Z = e.Location.Z; n.DJc = i, FNameUtil_1.FNameUtil.GetDynamicFName(e.ReasonName.toString()));
            switch (i)
            {

                case KscData_1.KscEntityRemoveReason.Dead:
                    2 === s.EntityType ? (l = Protocol_1.Aki.Protocol.dJg.create(); n.dJg = l; this.Fom()) : ((l = Protocol_1.Aki.Protocol.uJg.create()).F4n = e.KillerId; n.uJg = l);
                    break;
                case KscData_1.KscEntityRemoveReason.Coin:
                    var l = Protocol_1.Aki.Protocol.cJg.create();
                    n.cJg = l;
                    break;
                default:
                    return void(Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 20, "移除Potato实体失败: 未处理移除原因", ["creatureDataId", e.CreatureDataId], ["reasonName", e.ReasonName]))
            }
            t[e.CreatureDataId] = n
        }
    }
    Fom()
    {

        TimerSystem_1.TimerSystem.Next(() =>
        {

            var e = [];
            this.GetModel().GetAllEntities(e);
            for (const t of e) 1 === t.EntityType ? ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(t.Uid, 0) : 4 !== t.EntityType && 3 !== t.EntityType || ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.RemoveEntityByReasonType(t.Uid, 4)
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
        return this.BMd() && this.RemoveInputLayer(), (e = InputController_1.InputController.CreateInputLayer(12)) ? ((t = this.GetPossessedPlayerEntity()) ? InputController_1.InputController.AddInputLayer(t.Id, e) : KscLog_1.KscLog.Error("Input", 20, KscEnv_1.KscEnv.KscWorld, "Potato输入层加入异常,无法绑定实体"), !0) : (KscLog_1.KscLog.Error("Input", 20, KscEnv_1.KscEnv.KscWorld, "Potato输入层加入异常"), !1)
    }
    RemoveInputLayer()
    {

        var e = this.BMd();
        return e ? (InputController_1.InputController.RemoveInputLayer(e), e.Clear(), !0) : (KscLog_1.KscLog.Error("Input", 20, KscEnv_1.KscEnv.KscWorld, "Potato输入层移除异常"), !1)
    }
    BMd()
    {

        var e = this.GetPossessedPlayerEntity();
        if (e) return InputController_1.InputController.GetInputLayer(e.Id, 12)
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

        var r = this.GetModel();
        r.WeaponKscEntityMap.set(t, e), r.KscPlayerEntity ? ((t = e.GetMoveComponent()) && t.IsA(UE.KSC_Move_Around.StaticClass()) && t.SetAroundTarget(r.KscPlayerEntity); this.dwC()) : KscLog_1.KscLog.Error("Load", 17, e, "设置武器主人时玩家还未创建")
    }
    dwC()
    {

        var e = this.GetModel();
        t = [];
        for (const s of ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData())
        {

            var r = e.WeaponKscEntityMap.get(s.IncId);
            r && t.push(r)
        }
        var o = t.length;
        if (!(o <= 0))
            for (let e = 0; e < o; e++)
            {

                var a = t[e].GetMoveComponent();
                a && a.IsA(UE.KSC_Move_Around.StaticClass()) && a.SetIndexInfo(o, e)
            }
    }
    OnHandlePlayerHeadHpInfo(e, t)
    {

        super.OnHandlePlayerHeadHpInfo(e, t);
        this.xem.OnPlayerHpChange(e)
    }
    GmPrintInfo()
    {

        var e = this.GetModel();
        t = ["[ksc]Potato玩法"];
        t.push(`玩家 EntityId:${

e.KscPlayerEntityId
}, 服务端Id:` + e.KscPlayerCreatureDataId);
        for (const s of e.WeaponKscEntityMap.values())
        {

            var r = s.EntityId_;
            t.push(`武器 EntityId:${

r
}, 服务端Id:` + e.GetEntityCreatureId(r))
        }
        t.push("-------------------");
        var o;
        a = t.join("\n");
        UE.KuroStaticLibrary.IsEditor(GlobalData_1.GlobalData.World) && (o = GlobalData_1.GlobalData.World.GetWorld()) && UE.KismetSystemLibrary.PrintString(o, a, !0, !1, new UE.LinearColor(0, .66, 1, 1), 10)
    }
    InitDamageConfigs()
    {

        var e;
        t = KscEnv_1.KscEnv.KscWorld;
        r = (t || KscLog_1.KscLog.Error("Load", 20, KscEnv_1.KscEnv.KscWorld, "Potato InitDamageIdConfig failed"), t?.DamageData);
        r && r.IsValid() || KscLog_1.KscLog.Error("Load", 20, KscEnv_1.KscEnv.KscWorld, "Potato InitDamageIdConfig failed");
        for (const o of KSCDamageByKscGameplayType_1.configKSCDamageByKscGameplayType.GetConfigList(this.Model.GameplayType)) o.CalculateType === MULTI_RELATED_DAMAGE ? ((e = new UE.KSCDamage).DamageID = o.Id; e.Knocked = o.Knocked; e.CalculateType = o.CalculateType; e.Element = o.Element, 0 < o.Amplify && e.RelatedInfos.Add(new UE.KSCDamageRelated(o.Amplify * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, o.RelatedProperty, o.MainDamageType, o.SubDamageType)), 0 < o.Amplify1 && e.RelatedInfos.Add(new UE.KSCDamageRelated(o.Amplify1 * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, o.RelatedProperty1, o.MainDamageType1, o.SubDamageType1)), 0 < o.Amplify2 && e.RelatedInfos.Add(new UE.KSCDamageRelated(o.Amplify2 * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, o.RelatedProperty2, o.MainDamageType2, o.SubDamageType2)), 0 < o.Amplify3 && e.RelatedInfos.Add(new UE.KSCDamageRelated(o.Amplify3 * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, o.RelatedProperty3, o.MainDamageType3, o.SubDamageType3)), r.AddDamageData(o.Id, e)) : (e = new UE.KSCDamage(o.Id, !1, o.CalculateType, o.Element, o.Amplify * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND, o.RelatedProperty, void 0, 0), r.AddDamageData(o.Id, e))
    }
    SetAttrs(e, t, r)
    {

        if (e)
        {

            Info_1.Info.IsBuildDevelopmentOrDebug;
            var o = this.SubModel?.KscEntities.get(e.EntityId_);
            if (r && o)
                for (const n of attrId)
                {

                    var a = r[n] ?? 0;
                    if (3 === n)
                    {

                        var s = r[2];
                        if (s)
                        {

                            e.SetAttr(n, Math.min(s, a));
                            continue
                        }
                        Info_1.Info.IsBuildDevelopmentOrDebug && (s = this.GetModel().GetEntity(o.CreatureDataId)) && (1 === s.EntityType || 2 === s.EntityType) && KscLog_1.KscLog.Error("Attr", 20, KscEnv_1.KscEnv.KscWorld, "最大生命值没有下发", ["entityId", e.EntityId_], ["CreatureId", o.CreatureDataId])
                    }
                    else o.SetAttr(n, a);
                    e.SetAttr(n, a)
                }
            else KscLog_1.KscLog.Error("Attr", 20, KscEnv_1.KscEnv.KscWorld, "属性没有下发", ["entityId", e.EntityId_])
        }
        else KscLog_1.KscLog.Warn("Attr", 17, KscEnv_1.KscEnv.KscWorld, "Potato属性设置失败:异常Entity", ["propertyId", t])
    }
    Typ()
    {

        for (const e of this.GetModel().WeaponKscEntityMap.values()) e.SetAttr(225, 0)
    }
    Ryp()
    {

        var e, t, r;
        o = {};
        let a = !1;
        for ([e, t] of this.GetModel().DamageMap)
        {

            var s = this.GetModel().GetKscEntityHandle(e);
            s?.Valid && (s = s.KscEntity?.GetSkillComp()?.AttrSet_?.Attrs_) && (s = s.Get(225) ?? 0) !== t && (this.GetModel().DamageMap.set(e, s), o[e] = s; a = !0)
        }
        a && ((r = Protocol_1.Aki.Protocol.ump.create()).pmp = o, Net_1.Net.Send(25928, r))
    }
}
exports.PotatoSubController = PotatoSubController;
//# sourceMappingURL=PotatoSubController.js.map
