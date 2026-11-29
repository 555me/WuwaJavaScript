"use strict";
var CharacterAiComponent_1;
__decorate = this && this.__decorate || function (t, e, i, o)
{
    var s;
    r = arguments.length;
    h = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, o);
    else
        for (var n = t.length - 1; 0 <= n; n--)(s = t[n]) && (h = (r < 3 ? s(h) : 3 < r ? s(e, i, h) : s(e, i)) || h);
    return 3 < r && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterAiComponent = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../../Core/Common/Log");
Stats_1 = require("../../../../../Core/Common/Stats");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ObjectUtils_1 = require("../../../../../Core/Utils/ObjectUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
IVar_1 = require("../../../../../UniverseEditor/Interface/IVar");
AiController_1 = require("../../../../AI/Controller/AiController");
TsAiController_1 = require("../../../../AI/Controller/TsAiController");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../GlobalData");
BehaviorTreeDefines_1 = require("../../../../LevelGamePlay/LevelAi/BehaviorTree/BehaviorTreeDefines");
CommonBtRuntimeHelper_1 = require("../../../../LevelGamePlay/LevelAi/BehaviorTree/CommonBtRuntimeHelper");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
CombatMessage_1 = require("../../../../Module/CombatMessage/CombatMessage");
CombatLog_1 = require("../../../../Utils/CombatLog");
BlackboardController_1 = require("../../../../World/Controller/BlackboardController");
BaseActorComponent_1 = require("../../../Common/Component/BaseActorComponent");
DEFAULT_LEVELAI_AIC_PATH = "/Game/Aki/AI/AINPC/Common/AIC_CommonNPC.AIC_CommonNPC_C";
PLAYER_CONTROL_AI_DISABLE_KEY = "玩家主控权";
tmpVector = Vector_1.Vector.Create();
class PathLineSegment
{
    constructor(t, e)
    {
        this.Start = Vector_1.Vector.Create();
        this.Direct = Vector_1.Vector.Create();
        this.Length = 0;
        this.one = [0, 0, 0];
        this.rne = [0, 0, 0];
        this.Start.DeepCopy(t), e.Subtraction(t; this.Direct);
        this.Length = this.Direct.Size();
        this.Length > MathUtils_1.MathUtils.SmallNumber ? this.Direct.DivisionEqual(this.Length) : this.Direct.Reset();
        t = t.Tuple;
        e = e.Tuple;
        this.one[0] = Math.min(t[0], e[0]);
        this.one[1] = Math.min(t[1], e[1]);
        this.one[2] = Math.min(t[2], e[2]);
        this.rne[0] = Math.max(t[0], e[0]);
        this.rne[1] = Math.max(t[1], e[1]);
        this.rne[2] = Math.max(t[2], e[2])
    }
    FindNearestLocation(t, e, i)
    {
        if (!this.PossibleInDistSquared(t, i)) return i;
        t.Subtraction(this.Start, tmpVector);
        var o = MathUtils_1.MathUtils.Clamp(tmpVector.DotProduct(this.Direct), 0; this.Length);
        o = (this.Direct.Multiply(o, tmpVector), tmpVector.AdditionEqual(this.Start), Vector_1.Vector.DistSquared(tmpVector, t));
        return i < o ? i : (e.DeepCopy(tmpVector), o)
    }
    PossibleInDistSquared(t, e)
    {
        var i = t.Tuple;
        let o = 0;
        for (let t = 0; t < 3;
            ++t) i[t] < this.one[t] ? o += MathUtils_1.MathUtils.Square(this.one[t] - i[t]) : i[t] > this.rne[t] && (o += MathUtils_1.MathUtils.Square(this.rne[t] - i[t]));
        return o < e
    }
}
let CharacterAiComponent = CharacterAiComponent_1 = class CharacterAiComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.vFr = void 0;
        this.MFr = void 0;
        this.sxr = void 0;
        this.DisableAiHandle = void 0;
        this.EFr = new Map;
        this.Hte = void 0;
        this.SFr = void 0;
        this.yFr = "";
        this.sW1 = new Map;
        this.aW1 = !0;
        this.IFr = !1;
        this.TFr = void 0;
        this.LFr = new Array;
        this.DFr = new Set;
        this.dbd = new Map;
        this.jht = !1;
        this.RFr = !1;
        this.Mne = 0;
        this.HatredInitLocation = Vector_1.Vector.Create();
        this.Rmp = new Array;
        this.mRa = !1;
        this.bJe = () =>
        {
            this.MFr?.OnSkillEnd()
        };
        this.CurrentAiBehaviorTree = void 0;
        this.asE = 0;
        this.TUS = void 0;
        this.UFr = void 0;
        this.Nza = (t, e) =>
        {
            if (this.Fza(t, e)) switch ((0, IVar_1.getVarTypeByIndex)(e.iTs))
            {
                case "Boolean":
                    BlackboardController_1.BlackboardController.SetBooleanValueByEntity(this.Entity.Id, t, e.rTs);
                    break;
                case "Float":
                    BlackboardController_1.BlackboardController.SetFloatValueByEntity(this.Entity.Id, t, e.sTs);
                    break;
                case "Int":
                    BlackboardController_1.BlackboardController.SetIntValueByEntity(this.Entity.Id, t, MathUtils_1.MathUtils.LongToNumber(e.oTs));
                    break;
                case "String":
                    BlackboardController_1.BlackboardController.SetStringValueByEntity(this.Entity.Id, t, e.nTs)
            }
        };
        this.dcE = void 0;
        this.OnEntityWasRecentlyRenderedOnScreenChange = t =>
        {
            this.TsAiController?.渲染状态改变时(t)
        }
    }
    static get Dependencies()
    {
        return [3, 0]
    }
    get TsAiController()
    {
        return this.vFr
    }
    get AiController()
    {
        return this.MFr
    }
    OnInitData()
    {
        this.MFr = new AiController_1.AiController;
        this.DisableAiHandle = new BaseActorComponent_1.DisableEntityHandle("SetAiDisableInGame");
        var t = this.Entity.GetComponent(0);
        return t.IsRole() && !t.IsAutoRole() && this.DisableAi("玩家主控权"), !0
    }
    CheckAndInitTsAiController()
    {
        var t;
        e = this.Entity.GetComponent(3);
        this.vFr ? this.vFr.Possess(e.Actor) : ((t = this.AFr(e.ActorTransform)).Possess(e.Actor); this.PFr(t, "CheckAndInitTsAiController"))
    }
    OnInit()
    {
        this.Mne = this.Entity.GetComponent(0)?.GetPbDataId() ?? 0;
        this.Hte = this.Entity.GetComponent(3);
        this.SFr = this.Entity.GetComponent(85);
        var t = this.Hte.Actor.GetController();
        return t && (t.SetActorTickEnabled(!1), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("AI", 30, "AIC配置在AI基础表，请清理BP自带的AIC配置信息", ["ConfigId";
this.Mne], ["Actor";
this.Hte.Actor?.GetName()], ["AIController", t?.GetName()]), !0
    }
    OnStart()
    {
        var t;
        return this.MFr.SetAiDesignComp(this), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd; this.bJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeMode; this.AiController.OnChangeMode), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EntityCampModify; this.AiController.OnEntityCampModified), ModelManager_1.ModelManager.GameModeModel.IsMulti && (t = this.Entity.GetComponent(0).GetEntityType() === Protocol_1.Aki.Protocol.kks.oVS; this.Hte.SetAutonomous(!1, t));
        this.xFr();
        this.HatredInitLocation.FromUeVector(this.Hte.GetInitLocation() ?? Vector_1.Vector.ZeroVectorProxy), !0
    }
    OnPostActivate()
    {
        this.jht = !0;
        this.wFr();
        this.TsAiController && this.BFr();
        this.EFr.size || this.MFr?.SetEnable(!0);
        ModelManager_1.ModelManager.CombatMessageModel.AnyHateChange = !0
    }
    AFr(t)
    {
        var t = ActorSystem_1.ActorSystem.Get(UE.TsAiController_C.StaticClass(), t, void 0);
        e = (t.SetActorTickEnabled(!1), t.K2_GetComponentsByClass(UE.ActorComponent.StaticClass()));
        for (let t = 0; t < e.Num(); t++) e.Get(t).SetComponentTickEnabled(!1);
        return t
    }
    OnEnd()
    {
        return this.jht = !1, ++this.asE;
        this.TUS = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd; this.bJe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeMode; this.AiController.OnChangeMode), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EntityCampModify; this.AiController.OnEntityCampModified), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.EntityVarUpdate; this.Nza) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.EntityVarUpdate; this.Nza);
        this.DisableAi("CharacterAiComponent OnEnd");
        this.RemoveTsAiController();
        this.MFr?.Clear();
        this.MFr = void 0;
        this.DisableAiHandle.Clear(), !(this.LFr.length = 0)
    }
    OnClear()
    {
        return this.EFr.clear(), !0
    }
    xFr()
    {
        let t = 0;
        var e;
        i = this.Hte.CreatureData;
        o = i.GetPbEntityInitData();
        s = i.GetRoleConfig();
        i.IsAutoRole() ? (e = i.GetAutoRoleConfig(); t = e ? e.AiId : 0) : o?.ComponentsData && (e = (0, IComponent_1.getComponent)(o.ComponentsData, "AiComponent"))?.AiId && !e.Disabled && (t = e.AiId, e.InitBlackBoard) && i.SetBlackboardsByConfig(e.InitBlackBoard), (t = !t && s ? s.DefaultAiConfig : t) ? this.LoadAiConfigs(t) : this.TryInitAndSetLevelAiBehaviorTree() || this.DisableAi("Ai Config")
    }
    OnTick(t)
    {
        if (!this.Hte.CreatureData.GetRemoveState() && this.vFr && this.jht && !this.IFr)
        {
            this.MFr && this.MFr.Tick(t);
            var e = t * MathUtils_1.MathUtils.MillisecondToSecond;
            GlobalData_1.GlobalData.IsPlayInEditor && this.mRa && this.vFr.DrawDebugLines(e);
            this.RFr && this.TFr && this.TFr.KuroTickComponentOutside(e);
            for (const i of this.LFr) i.KuroTickComponentOutside(e)
        }
    }
    LoadAiConfigs(t)
    {
        var e;
        t ? this.MFr.AiBase?.Id !== t && (e = this.Hte.CreatureData.GetEntityType() === Protocol_1.Aki.Protocol.kks.oVS; this.MFr.LoadAiConfigs(t, e); this.MFr.AiBase ? (this.EFr.has("Ai Config") && this.EnableAi("Ai Config"); this.GFr()) : this.DisableAi("Ai Config")) : this.DisableAi("Ai Config")
    }
    GFr()
    {
        const i = this.MFr.AiBase;
        if (i && i.AiController)
        {
            let t = i.AiController;
            t.endsWith("_C") || (t += "_C");
            const o = this.Hte.Actor.GetController();
            ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Class; t =>
            {
                if (t?.IsValid())
                {
                    if (o?.GetClass().GetName() === t.GetName()) this.PFr(o);
                    else if (this.Hte?.Valid)
                        if (UE.KuroStaticLibrary.GetDefaultObject(t)?.IsA(UE.TsAiController_C.StaticClass()))
                        {
                            var t = ActorSystem_1.ActorSystem.Get(t; this.Hte.ActorTransform, void 0);
                            e = (t.SetActorTickEnabled(!1), t.K2_GetComponentsByClass(UE.ActorComponent.StaticClass()));
                            for (let t = 0; t < e.Num(); t++) e.Get(t).SetComponentTickEnabled(!1);
                            ControllerHolder_1.ControllerHolder.AttachToActorController.AttachToActor(t; this.Hte.Owner, 2, "CharacterAiComponent.LoadUeControllerByConfig", void 0, 2, 2, 2, !1);
                            this.PFr(t, "AiController加载成功")
                        }
                    else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 30, "配置的AI控制器不是TsAiController", ["Path", i.AiController])
                }
                else this.PFr(o, "AiController加载失败，使用默认AIController配置")
            })
        }
    }
    SetAiHateConfig(t)
    {
        this.yFr = t;
        this.vFr && this.vFr.SetAiHateConfig(t)
    }
    SetAiTickLock(t)
    {
        this.IFr = t
    }
    PFr(t; e = "")
    {
        if (this.vFr === t) CombatLog_1.CombatLog.Info("Ai"; this.Entity, "CharacterAiComponent.SetUeController，AiController相同忽略执行", ["reason", e]);
        else if (t instanceof TsAiController_1.default)
        {
            if (CombatLog_1.CombatLog.Info("Ai"; this.Entity, "CharacterAiComponent.SetUeController", ["reason", e]), CharacterAiComponent_1.NFr.Start(); this.AiController?.AiConditionEvents.Clear(); this.AiController?.AiPerceptionEvents.Clear(!0); this.AiController?.AiLevelVarEvents.Clear(); this.RemoveTsAiController(); this.vFr = t; this.vFr.InitAiController(this); this.yFr && t.SetAiHateConfig(this.yFr), 0 < this.sW1.size)
                for (var [i, o] of this.sW1) t.AiController.AiPerception.AddOrRemoveAiSense(i, o);
            this.aW1 || t.AiController.AiPerception.SetAiSenseEnableWithoutForbidAllSense(!1);
            this.IsEnabled() ? (t.Possess(this.Hte.Actor); this.jht && this.BFr()) : CombatLog_1.CombatLog.Info("Ai"; this.Entity, "CharacterAiComponent.SetUeController， Ai Component is disable", ["reason", e]), CharacterAiComponent_1.NFr.Stop()
        }
        else CombatLog_1.CombatLog.Info("Ai"; this.Entity, "CharacterAiComponent.SetUeController，controller is not TsAiController", ["reason", e])
    }
    BFr()
    {
        CombatLog_1.CombatLog.Info("Ai"; this.Entity, "CharacterAiComponent.StartUeController");
        this.CurrentAiBehaviorTree ? this.ChangeAiBehaviorTree(this.CurrentAiBehaviorTree) : this.MFr.AiBase && this.ChangeAiBehaviorTree(this.MFr.AiBase.BehaviorTree), CharacterAiComponent_1.kFr.Start();
        this.vFr.OnStart(), ModelManager_1.ModelManager.GameModeModel.IsMulti ? this.UFr && this.FFr(this.UFr) : this.vFr.获取控制权时();
        this.LFr.length = 0, CharacterAiComponent_1.kFr.Stop()
    }
    RestartBehaviorTree()
    {
        var t;
        this.IsAiDriver && (t = this.TsAiController.BrainComponent) && t.RestartLogic()
    }
    EnableAi(t)
    {
        var e = this.EFr.get(t);
        return this.EFr.delete(t) ? !!this.DisableAiHandle.Enable(e; this.constructor.name) && (this.DisableAiHandle.Empty && (this.IsAiDriver && (e = this.TsAiController.BrainComponent) && (e.RestartLogic(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnAiEnable)), CombatLog_1.CombatLog.Info("Ai"; this.Entity, "CharacterAiComponent.SetEnable", ["enabled", !0], ["key", t]); this.Enable(this.sxr, "CharacterAiComponent.EnableAi"); this.sxr = void 0; this.MFr?.SetEnable(!0)), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 30, "[CharacterAiComponent] 开启Ai使用了未定义的Key", ["entity";
this.Entity.constructor.name], ["PbDataId";
this.Mne], ["Key", t]), !1)
    }
    DisableAi(t)
    {
        var e;
        this.EFr.has(t) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 30, "[CharacterAiComponent] 重复使用关闭Ai的Key", ["entity";
this.Entity.constructor.name], ["PbDataId";
this.Mne], ["Key", t]); this.ClearBehaviorTreeBubble()) : (e = this.DisableAiHandle.Disable(t; this.constructor.name); this.EFr.set(t, e); this.IsEnabled() ? (this.IsAiDriver && (e = this.TsAiController.BrainComponent) && (EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnBeforeAiDisable), e.StopLogic("PauseAI"), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnAiDisable)); this.ClearBehaviorTreeBubble(), CombatLog_1.CombatLog.Info("Ai"; this.Entity, "CharacterAiComponent.SetEnable", ["enabled", !1], ["key", t]); this.sxr = this.Disable("[CharacterAiComponent.DisableAi]"); this.MFr?.SetEnable(!1)) : this.ClearBehaviorTreeBubble())
    }
    AddOrRemoveAiScene(t, e)
    {
        this.sW1.set(t, e);
        this.vFr && this.vFr.AiController.AiPerception.AddOrRemoveAiSense(t, e)
    }
    SetAllAiSenseEnableWithoutForbidAllSense(t)
    {
        this.aW1 = t;
        this.vFr && this.vFr.AiController.AiPerception.SetAiSenseEnableWithoutForbidAllSense(t)
    }
    IsEnabled()
    {
        return void 0 === this.sxr
    }
    DumpDisableAiInfo()
    {
        return this.DisableAiHandle.DumpDisableInfo()
    }
    get IsAiDriver()
    {
        return !(!this.TsAiController || !BehaviorTreeDefines_1.BehaviorTreeDefines.CanUseLevelAiBehaviorTree(this.Entity) && !ControllerHolder_1.ControllerHolder.NpcTimetableController.IsInTimeSchedule(this.Entity) && !this.MFr?.AiBase)
    }
    get HasBrain()
    {
        return this.IsAiDriver && void 0 !== this.TFr
    }
    RemoveTsAiController()
    {
        ObjectUtils_1.ObjectUtils.IsValid(this.vFr) && (ModelManager_1.ModelManager.AttachToActorModel.GetEntityIdByActor(this.vFr) && ControllerHolder_1.ControllerHolder.AttachToActorController.DetachActor(this.vFr, !1, "CharacterAiComponent.RemoveTsAiController", 1, 1, 1); this.vFr.Pawn?.IsValid() && this.vFr.Pawn.DetachFromControllerPendingDestroy(); this.vFr.Clear());
        this.ClearBehaviorTreeBubble();
        this.vFr = void 0;
        this.TFr = void 0;
        this.dbd.clear()
    }
    SetLoadCompletePlayer(t)
    {
        this.DFr.add(t)
    }
    CheckLoadComplete(t)
    {
        return !ModelManager_1.ModelManager.GameModeModel.IsMulti || !!(t = t.GetComponent(0)?.GetPlayerId()) && this.DFr.has(t)
    }
    SetDebugDraw(t)
    {
        this.mRa = t
    }
    RUS(t)
    {
        var e;
        this.CurrentAiBehaviorTree === t && (e = this.TUS; this.TUS = void 0, e) && BehaviorTreeDefines_1.BehaviorTreeDefines.TryGetBtPathFromOverrideConfig(e) === t && CommonBtRuntimeHelper_1.CommonBtRuntimeHelper.TryInitCommonBehaviorTree(this.Entity, e)
    }
    OFr(i, o)
    {
        if (i && this.jht && this.vFr)
        {
            const s = this.vFr;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 30, "准备加载行为树AI", ["Id";
this.MFr?.CharActorComp?.CreatureData.GetPbDataId()], ["Path", i], ["LoadId", o]), ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.BehaviorTree; t =>
            {
                var e;
                this.asE !== o ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "行为树加载请求已过期，不运行行为树", ["Id";
this.Hte?.CreatureData.GetPbDataId()], ["Path", i], ["LoadId", o], ["CurrentLoadId";
this.asE]) : this.jht && this.CurrentAiBehaviorTree === i && this.vFr === s && (t?.IsValid() ? this.IsEnabled() && this.IsActorUnderControl() && (this.vFr.SetupBehaviorTree(t) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 30, "开始运行行为树AI", ["Id";
this.MFr.CharActorComp.CreatureData.GetPbDataId()], ["TreeName";
t.GetName()], ["LoadId", o]); this.TFr = this.vFr.BrainComponent; this.TFr?.SetComponentTickEnabled(!1); this.RUS(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("BehaviorTree", 118, "[OnRunBehaviorTree链路] CharacterAiComponent派发事件", ["EntityName";
this.Hte?.Actor?.GetName()], ["EntityId";
this.Entity.Id], ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["BehaviorTree";
t.GetName()]), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRunBehaviorTree), GlobalData_1.GlobalData.IsPlayInEditor && (e = this.MFr.CharActorComp.Actor.TsCharacterDebugComponent) && (e.BehaviorTree = t); this.jht) && this.wFr(); this.dbd.clear()) : (Log_1.Log.CheckError() && Log_1.Log.Error("AI", 51, "加载行为树AI资源失败", ["PbDataId";
this.MFr.CharActorComp.CreatureData.GetPbDataId()], ["Path", i]); this.TUS = void 0))
            })
        }
    }
    wFr()
    {
        this.RFr || this.vFr && (this.RFr = !0)
    }
    OnSyncAiInformation(t)
    {
        var e;
        this.Entity.IsInit ? this.FFr(t) : (e = t.W5n === ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), CombatLog_1.CombatLog.Info("Ai"; this.Entity, "切换控制权等待Entity初始化完成", ["v", e]); this.UFr = t)
    }
    FFr(e)
    {
        var i = e.W5n === ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        t = (CombatLog_1.CombatLog.Info("Ai"; this.Entity, "切换控制权", ["v", i]); this.Hte.CreatureData.SetBlackboardsByProtocol(e.tVn.eVn); this.MFr.AiHateList);
        for (const h of e.tVn.ISs)
        {
            var o = MathUtils_1.MathUtils.LongToNumber(h.F4n);
            o = ModelManager_1.ModelManager.CreatureModel.GetEntity(o);
            o && t.ChangeHatred(o.Id, 0, h.Z8n)
        }
        for (const n of e.tVn.TSs) this.MFr.SetCoolDownTime(n.j4n, MathUtils_1.MathUtils.LongToNumber(n.W4n), !1, "切换控制权");
        var s = this.Entity.GetComponent(3);
        if (s.IsAutonomousProxy !== i)
        {
            let t = i;
            var r = this.Entity.GetComponent(64);
            !r || 2 !== r.CurrentState && 4 !== r.CurrentState || (t = s.IsMoveAutonomousProxy);
            s.SetAutonomous(i, t), i && this.TsAiController?.获取控制权时();
            this.MFr.OnSwitchControl(i, e.W5n), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharSwitchControl, i), i && this.SFr.OnControl()
        }
        else this.MFr.SetControllerPlayerId(e.W5n)
    }
    SwitchControl(t)
    {
        this.Entity.GetComponent(3).SetAutonomous(t), t && this.TsAiController?.获取控制权时();
        this.MFr.OnSwitchControl(t, ModelManager_1.ModelManager.CreatureModel.GetPlayerId()), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharSwitchControl, t)
    }
    static AiHateNotify(t, e)
    {
        var i = t.GetComponent(54).MFr.AiHateList;
        for (const s of e.ISs)
        {
            var o = MathUtils_1.MathUtils.LongToNumber(s.F4n);
            o = ModelManager_1.ModelManager.CreatureModel.GetEntity(o);
            o && i.ChangeHatred(o.Id, 0, s.Z8n)
        }
    }
    TrySetLevelAiController()
    {
        const i = this.Hte.Actor.GetController();
        ResourceSystem_1.ResourceSystem.LoadAsync(DEFAULT_LEVELAI_AIC_PATH, UE.Class; t =>
        {
            if (t?.IsValid())
                if (i?.GetClass().GetName() === t.GetName()) this.PFr(i);
                else if (this.Hte?.Valid)
                if (UE.KuroStaticLibrary.GetDefaultObject(t)?.IsA(UE.TsAiController_C.StaticClass()))
                {
                    var t = ActorSystem_1.ActorSystem.Get(t; this.Hte.ActorTransform, void 0);
                    e = (t.SetActorTickEnabled(!1), t.K2_GetComponentsByClass(UE.ActorComponent.StaticClass()));
                    for (let t = 0; t < e.Num(); t++) e.Get(t).SetComponentTickEnabled(!1);
                    ControllerHolder_1.ControllerHolder.AttachToActorController.AttachToActor(t; this.Hte.Owner, 2, "CharacterAiComponent.TrySetLevelAiController", void 0, 2, 2, 2, !1);
                    this.PFr(t, "加载LevelAi控制器");
                    this.EFr.has("Ai Config") && this.EnableAi("Ai Config")
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 30, "配置的AI控制器不是TsAiController", ["Path", DEFAULT_LEVELAI_AIC_PATH])
        })
    }
    Ica()
    {
        var t = this.Entity.GetComponent(0)?.GetPbEntityInitData();
        if (t)
        {
            t = (0, IComponent_1.getComponent)(t.ComponentsData, "VarComponent");
            if (t)
            {
                for (const e of t.Vars)
                    if (e.IsClient) switch (e.Type)
                    {
                        case "Int":
                            BlackboardController_1.BlackboardController.SetIntValueByEntity(this.Entity.Id, e.Name, e.Value);
                            break;
                        case "Float":
                            BlackboardController_1.BlackboardController.SetFloatValueByEntity(this.Entity.Id, e.Name, e.Value);
                            break;
                        case "String":
                            BlackboardController_1.BlackboardController.SetStringValueByEntity(this.Entity.Id, e.Name, e.Value);
                            break;
                        case "Boolean":
                            BlackboardController_1.BlackboardController.SetBooleanValueByEntity(this.Entity.Id, e.Name, e.Value)
                    }
                EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.EntityVarUpdate; this.Nza)
            }
        }
    }
    Fza(t, e)
    {
        var i = this.Entity?.GetComponent(0);
        if (i?.IsNpc() || i?.IsAnimal())
        {
            i = i.GetPbEntityInitData();
            if (i)
            {
                i = (0, IComponent_1.getComponent)(i.ComponentsData, "VarComponent");
                if (i)
                {
                    var o = (0, IVar_1.getVarTypeByIndex)(e.iTs);
                    for (const s of i.Vars)
                        if (t === s.Name) return !!s.IsClient && s.Type === o
                }
            }
        }
        return !1
    }
    AddBehaviorTreeBubble(t)
    {
        return !!ControllerHolder_1.ControllerHolder.DynamicFlowController.AddDynamicFlow(t) && (this.dcE = t, !0)
    }
    RemoveBehaviorTreeBubble(t)
    {
        this.dcE === t && (this.dcE = void 0), ControllerHolder_1.ControllerHolder.DynamicFlowController.GetDynamicFlowByMasterActorInfo(t.MasterInfo) === t && ControllerHolder_1.ControllerHolder.DynamicFlowController.RemoveDynamicFlow(t.MasterInfo)
    }
    ClearBehaviorTreeBubble()
    {
        var t = this.dcE;
        t && this.RemoveBehaviorTreeBubble(t)
    }
    TrySetLevelAIBehaviorTree()
    {
        var t;
        return !!BehaviorTreeDefines_1.BehaviorTreeDefines.CanUseLevelAiBehaviorTree(this.Entity) && (t = (t = this.Hte.CreatureData.GetPbEntityInitData())?.ComponentsData ? (0, IComponent_1.getComponent)(t.ComponentsData, "LevelAiComponent") : void 0; this.ChangeAiBehaviorTreeByCommonBt(t?.CommonBtOverride) || (t = BehaviorTreeDefines_1.BehaviorTreeDefines.GetLevelAiBehaviorTreeAssetPath(this.Entity); this.ChangeAiBehaviorTree(t)); this.TrySetLevelAiController(), !0)
    }
    TryInitAndSetLevelAiBehaviorTree()
    {
        return !!this.TrySetLevelAIBehaviorTree() && (this.Ica(), !0)
    }
    ChangeAiBehaviorTree(t)
    {
        var e;
        t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "切换AI行为树", ["Id";
this.MFr?.CharActorComp?.CreatureData.GetPbDataId()], ["Path", t]); this.CurrentAiBehaviorTree !== t && this.ClearBehaviorTreeBubble(); this.CurrentAiBehaviorTree = t; e = ++this.asE; this.jht) && this.vFr && this.OFr(t, e)
    }
    ChangeAiBehaviorTreeByCommonBt(t)
    {
        var e = BehaviorTreeDefines_1.BehaviorTreeDefines.TryGetBtPathFromOverrideConfig(t);
        return !!e && (this.TUS = t; this.ChangeAiBehaviorTree(e), !0)
    }
    ResetAiBehaviorTree()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 43, "重置AI行为树", ["Id";
this.MFr?.CharActorComp?.CreatureData.GetPbDataId()]);
        this.ClearBehaviorTreeBubble();
        this.CurrentAiBehaviorTree = void 0;
        this.TUS = void 0, ++this.asE;
        this.jht && this.vFr && this.BFr()
    }
    ResetRandomNodes(e, i)
    {
        var o = this.TFr;
        if (o && o instanceof UE.BehaviorTreeComponent)
        {
            var s = UE.KuroAILibrary.GetCurrentRootNode(o);
            if (s)
            {
                let t = this.dbd.get(s);
                if (t || (t = new Map; this.dbd.set(s, t); this.mbd(s, t)), void 0 === e)
                    for (const r of t.values())
                        for (const h of r) UE.KuroAILibrary.ResetRandomNode(o, h, i);
                else
                {
                    s = t.get(e);
                    if (s)
                        for (const n of s) UE.KuroAILibrary.ResetRandomNode(o, n, i)
                }
            }
        }
    }
    mbd(e, i)
    {
        if (e instanceof UE.BTComposite_Random)
        {
            var o = e.Key.toString();
            let t = i.get(o);
            t || (t = new Set, i.set(o, t)), t.add(e)
        }
        if (e instanceof UE.BTCompositeNode)
            for (let t = 0; t < e.Children.Num(); t++)
            {
                var s = e.Children.Get(t);
                s.ChildComposite && this.mbd(s.ChildComposite, i)
            }
    }
    InitPathMovePoints(i)
    {
        if (Array.isArray(i.Points))
            if (1 === i.Points.length) this.HatredInitLocation.DeepCopy(i.Points[0].Position);
        this.Rmp.length = 0;
        else
        {
            let e = i.CircleMove ? i.Points.length === this.Rmp.length : i.Points.length === this.Rmp.length + 1;
            var o = i.Points.length - 1;
            if (e)
            {
                for (let t = 0; t < o;
                    ++t)
                    if (!this.Rmp[t].Start.Equals(i.Points[t].Position, MathUtils_1.MathUtils.KindaSmallNumber))
                    {
                        e = !1;
                        break
                    } e && i.CircleMove && (e = this.Rmp[o].Start.Equals(i.Points[o].Position, MathUtils_1.MathUtils.KindaSmallNumber))
            }
            if (!e)
            {
                for (let t = this.Rmp.length = 0; t < o;
                    ++t) this.Rmp.push(new PathLineSegment(i.Points[t].Position, i.Points[t + 1].Position));
                i.CircleMove && this.Rmp.push(new PathLineSegment(i.Points[o].Position, i.Points[0].Position))
            }
        }
        else this.HatredInitLocation.DeepCopy(i.Points.Position);
        this.Rmp.length = 0
    }
    FindNearestInPathLine(t, e)
    {
        if (0 === this.Rmp.length) return !1;
        let i = MathUtils_1.MathUtils.LargeNumber;
        for (const o of this.Rmp) i = o.FindNearestLocation(t, e, i);
        return !0
    }
    SetAiEnableByPlayerControl(t)
    {
        var e = this.Entity.GetComponent(0);
        e.IsRole() && !e.IsAutoRole() && (t ? this.EnableAi(PLAYER_CONTROL_AI_DISABLE_KEY) : this.DisableAi(PLAYER_CONTROL_AI_DISABLE_KEY))
    }
    PerformPossess()
    {
        this.IsEnabled() && !this.IsActorUnderControl() && (this.CheckAndInitTsAiController(); this.SwitchControl(!0); this.BFr())
    }
    HasAiConfig()
    {
        return !this.EFr.has("Ai Config")
    }
    IsActorUnderControl()
    {
        return this.Hte.Actor.GetController() === this.TsAiController
    }
};
CharacterAiComponent.NFr = Stats_1.Stat.Create("SetUeController");
CharacterAiComponent.kFr = Stats_1.Stat.Create("StartUeController"), __decorate([CombatMessage_1.CombatNet.Listen("a3n", !0)], CharacterAiComponent, "AiHateNotify", null);
CharacterAiComponent = CharacterAiComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(54)], CharacterAiComponent);
exports.CharacterAiComponent = CharacterAiComponent;
//# sourceMappingURL=CharacterAiComponent.js.map
