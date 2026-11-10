"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.playerFollowerChairHandlerFactory = exports.PlayerFollowerChairHandlerFactory = exports.PlayerFollowerChairHandler = exports.RegardAsChairHandler = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
LevelConditionRegistry_1 = require("../../../../../../LevelGamePlay/LevelConditions/LevelConditionRegistry");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
SceneTeamDefine_1 = require("../../../../../../Module/SceneTeam/SceneTeamDefine");
ScrollingTipsController_1 = require("../../../../../../Module/ScrollingTips/ScrollingTipsController");
SceneInteractionManager_1 = require("../../../../../../Render/Scene/Interaction/SceneInteractionManager");
EffectUtil_1 = require("../../../../../../Utils/EffectUtil");
ResponsibilityChain_1 = require("../../../../../../Utils/ResponsibilityChain/ResponsibilityChain");
WaitEntityTask_1 = require("../../../../../../World/Define/WaitEntityTask");
ChairMonitor_1 = require("./ChairMonitor");
ChairPresentationNet_1 = require("./ChairPresentationNet");
ChairRemotePresenter_1 = require("./ChairRemotePresenter");
ChairSummonEvaluator_1 = require("./ChairSummonEvaluator");
IFollow_1 = require("./IFollow");
WAIT_REASON = "PlayerFollowerChairHandler.AddFollower";
SUMMON_FAIL_TIP_TEXT_ID = "Flying_Tip_002";
CHAIR_SIT_DOWN_TYPE = 1;
CHAIR_ITEM_ID = 70360001;
SUMMON_CHAIR_SKILL_ID = 210062;
SIT_DOWN_COMPLETE_TIMEOUT_MS = 3e3;
CHAIR_CONVERGE_MAX_RETRY_COUNT = 2;
CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE = {
    [0]: 2,
    1: 1,
    2: 0
};
SCENE_STATE_TO_CHAIR_PERFORMANCE_STATE = {
    [2]: 0,
    1: 1,
    0: 2
};
class RegardAsChairHandler extends ResponsibilityChain_1.AbstractHandler
{
    CanHandle(e)
    {
        return !0 === e.EntityHandle.Entity?.GetComponent(393)?.IsChair
    }
    ExecuteProcessing(e)
    {
        e.OutPlayerFollowerHandlerType = IFollow_1.EPlayerFollowerHandlerType.Chair
    }
    ShouldStop(e)
    {
        return !1
    }
    ExecuteStopping(e)
    {}
}
exports.RegardAsChairHandler = RegardAsChairHandler;
class PlayerFollowerChairHandler extends IFollow_1.PlayerFollowerSwallowHandler
{
    constructor()
    {
        super();
        this.OwnerPlayerId = 0;
        this.ChairCreatureDataId = 0;
        this.qtg = new Map;
        this.PHM = void 0;
        this.x$M = !1;
        this.JOM = void 0;
        this.lAM = 0;
        this.rRS = new ChairSummonEvaluator_1.ChairSummonEvaluator;
        this.IsChairShown = !1;
        this.ZUS = void 0;
        this._AM = void 0;
        this.uAM = void 0;
        this.k$M = 0;
        this.G$M = void 0;
        this.O$M = void 0;
        this.Srn = void 0;
        this.nRS = 0;
        this.sRS = void 0;
        this.aRS = void 0;
        this.exS = void 0;
        this.ZOM = void 0;
        this.eqM = 0;
        this.hRS = void 0;
        this.lRS = !1;
        this._RS = void 0;
        this.uRS = void 0;
        this.dAM = 0;
        this.mAM = void 0;
        this.RFM = !1;
        this.wFM = void 0;
        this.LFM = 0;
        this.PFM = !1;
        this.M6c = (e, i, t) =>
        {
            var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
            r && r === e && !t && this.cRS("PlayerFollowerChairHandler.GravityChanged")
        };
        this.ddu = e =>
        {
            this.RFM = "LevelD" !== e.PlotLevel;
            this.RFM && this.cRS("PlayerFollowerChairHandler.EnterPlot")
        };
        this.hWe = () =>
        {
            this.RFM = !1
        };
        this.ZMy = () =>
        {
            this.cRS("PlayerFollowerChairHandler.RestrictCondition")
        };
        this.bFM = (e, i) =>
        {
            var t = this.uAM;
            t && i.Entity === t && this.fAM(t) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体被直接移除, 清理坐下与召唤状态", ["CreatureDataId";
this.ChairCreatureDataId], ["RemoveType", e]); this.IsLocalOwner() && (this.IsChairShown && this.iqM(!1, "PlayerFollowerChairHandler.ChairEntityRemoved"); this.CAM(); this.ERS(); this.mRS(); this.ixS(); this.CRS(); this.IRS(!0, "PlayerFollowerChairHandler.ChairEntityRemoved"); this.SRS(t); this.MRS()); this.JOM.StopRemoteVisibility(); this.pAM(); this.IsChairShown = !1; this.ZUS = void 0; this._AM = void 0)
        };
        this.xie = (e, i) =>
        {
            var i = i?.Entity ?? this.ZOM;
            t = i?.GetComponent(31);
            r = !!t?.Chair && this.fAM(t.Chair);
            this.lRS || !!this.sRS || !!this.aRS || r && t?.IsSitDown ? (this.SRS(void 0, i); this.cRS("PlayerFollowerChairHandler.ChangeRole")) : !this.exS || this.ChairCreatureDataId <= 0 || (r = e?.Entity; t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity, r?.Valid && t?.Valid && this.oxS(t, r; this.lAM))
        };
        this.gAM = (e, i) =>
        {
            var t = this.uAM?.GetComponent(1);
            (0, RegisterComponent_1.isComponentInstance)(t, 224) && t.GetSceneInteractionLevelHandleId() === e && (t = SCENE_STATE_TO_CHAIR_PERFORMANCE_STATE[i], Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.OnChairStateReached] 椅子状态机到达目标态", ["handle", e], ["sceneState", i], ["realPerformanceState", t]), void 0 !== t) && (this._AM = t, void 0 === this.ZUS || t === this.ZUS ? this.k$M = 0 : this.q$M())
        };
        this.tqM = () =>
        {
            this.iqM(this.IsChairShown, "PlayerFollowerChairHandler.ScenePlayerChanged")
        };
        this.rqM = () =>
        {
            this.iqM(this.IsChairShown, "PlayerFollowerChairHandler.ReConnectSuccess");
            this.bHM()
        }
    }
    static Create(e)
    {
        const i = new PlayerFollowerChairHandler;
        i.OwnerPlayerId = e;
        i.JOM = new ChairRemotePresenter_1.ChairRemotePresenter(i);
        var e = ModelManager_1.ModelManager.PlotModel;
        return i.RFM = !0 === e?.IsInPlot && "LevelD" !== e.PlotConfig.PlotLevel, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, i.bFM), i.IsLocalOwner() && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AnyCharGravityDirectChanged, i.M6c), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, i.ddu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd, i.hWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, i.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ScenePlayerChanged, i.tqM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ReConnectSuccess, i.rqM); i.PFM = !0, i.DFM(); e = EffectUtil_1.EffectUtil.GetEffectPath(SceneTeamDefine_1.GO_BATTLE_MATERIAL), ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PD_CharacterControllerDataGroup_C; e =>
        {
            e && (i.Srn = e)
        })), i
    }
    IsLocalOwner()
    {
        var e = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0;
        return e <= 0 || this.OwnerPlayerId === e
    }
    pRS()
    {
        var e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(197);
        return !!e && !e.IsStandardGravity
    }
    AFM()
    {
        let e = void 0;
        return this.pRS() ? e = "当前处于非常规重力" : this.RFM && (e = "当前处于非 D 级剧情"), !e || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, `[PlayerFollowerChairHandler] ${e}, 禁止召唤椅子`), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID), !1)
    }
    DFM()
    {
        var e;
        i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(CHAIR_ITEM_ID).RestrictConditionGroupId;
        i <= 0 || (e = new LevelConditionRegistry_1.ConditionPassCallback(this.ZMy), LevelConditionRegistry_1.LevelConditionRegistry.RegisterConditionGroup(i, e) && (this.LFM = i; this.wFM = e))
    }
    UFM()
    {
        this.LFM <= 0 || !this.wFM || (LevelConditionRegistry_1.LevelConditionRegistry.UnRegisterConditionGroup(this.LFM; this.wFM); this.LFM = 0; this.wFM = void 0)
    }
    cRS(e)
    {
        this.ChairCreatureDataId <= 0 || this.vRS(e)
    }
    HasFollower(e)
    {
        return this.ChairCreatureDataId === e
    }
    GetChairCreatureDataId()
    {
        return this.ChairCreatureDataId
    }
    fAM(e)
    {
        var i;
        return !(this.ChairCreatureDataId <= 0) && void 0 !== (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) && i === e
    }
    IsSummonedChairSitDownNotSettled(e)
    {
        return !!this.fAM(e) && 1 !== this._AM
    }
    IsSummonedChairManualSitBlocked(e)
    {
        return !!this.fAM(e) && this.IsChairShown && 2 !== this._AM
    }
    IsChairSpaceOccupied(e)
    {
        return !!this.fAM(e) && this.x$M
    }
    SetChairSpaceOccupied(e, i, t, r)
    {
        var o;
        this.fAM(e) && (o = this.x$M; this.x$M = i; t = t?.IsValid() ? t : void 0; r = r?.IsValid() ? r : void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.SetChairSpaceOccupied] 椅子空间占用状态", ["ChairId", e.Id], ["ChairCreatureDataId";
this.ChairCreatureDataId], ["Occupied", i], ["Previous", o], ["TriggerActor", t], ["TriggerActorName", t?.GetName()], ["TriggerActorClass", t?.GetClass().GetName()], ["CurrentOccupantActor", r], ["CurrentOccupantActorName", r?.GetName()], ["CurrentOccupantActorClass", r?.GetClass().GetName()])
    }
    AddFollowerReceiver()
    {
        return {
            ReceiveExecute: i =>
            {
                var e = ModelManager_1.ModelManager.CreatureModel.GetEntity(i.CreatureDataId)?.Entity;
                this.ChairCreatureDataId === i.CreatureDataId && this.uAM === e && !0 === e?.Valid || this.qtg.has(i.CreatureDataId) || (e = WaitEntityTask_1.WaitEntityTask.Create(WAIT_REASON, i.CreatureDataId; e =>
                {
                    this.qtg.delete(i.CreatureDataId), e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(i.CreatureDataId)?.Entity) && !0 === e.GetComponent(393)?.IsChair && (0 < this.ChairCreatureDataId && this.ChairCreatureDataId !== i.CreatureDataId && this.CleanupCurrentChair(); this.ChairCreatureDataId = i.CreatureDataId; this.SetChairPerformanceControlledExternally(e, !0); this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.InitHide", !1))
                }, IFollow_1.WAIT_FOLLOWER_TIME, !1, !0)) && this.qtg.set(i.CreatureDataId, e)
            }
        }
    }
    TryStartRemoteVisibilityByChairEntity(e)
    {
        this.JOM.TryStartRemoteVisibilityByChairEntity(e), ChairPresentationNet_1.ChairPresentationNet.ApplyCachedPresentation(this.OwnerPlayerId; this.ChairCreatureDataId, this) || this.JOM.TryRestoreFromEntityState(e)
    }
    TryRebindLocalChairEntity(e)
    {
        this.ChairCreatureDataId <= 0 || e.GetComponent(0)?.GetCreatureDataId() === this.ChairCreatureDataId && this.uAM !== e && (this.MRS(); this.IsChairShown = !1; this.SetChairPerformanceControlledExternally(e, !0); this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.RebindLocalChair", !1))
    }
    OnRemoteChairPresentationNotify(e, i, t, r)
    {
        this.JOM.OnRemotePresentationNotify(e, i, t, r)
    }
    RemoveFollowerReceiver()
    {
        return {
            ReceiveExecute: e =>
            {
                this.ChairCreatureDataId === e && (this.IsChairShown && this.iqM(!1, "PlayerFollowerChairHandler.RemoveFollower"); this.CAM(); this.ERS(); this.mRS(); this.ixS(); this.JOM.StopRemoteVisibility(); this.CRS(); this.IRS(!0, "PlayerFollowerChairHandler.RemoveFollower"); this.SRS(); this.MRS(), (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity) && (this.ChangeChairPerformanceState(i, 0); this.SetChairPerformanceControlledExternally(i, !1)); this.pAM(); this.IsChairShown = !1; this.ChairCreatureDataId = 0; this.ZUS = void 0; this._AM = void 0);
                var i = this.qtg.get(e);
                i && (i.Cancel(); this.qtg.delete(e))
            }
        }
    }
    SRS(e, i)
    {
        i = (i ?? ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(31);
        if (i?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.ExitSitDown"), i?.IsSitDown)
        {
            if (i.Chair)
            {
                if (!this.fAM(i.Chair)) return
            }
            else if (!e || !this.fAM(e)) return;
            i.PreLeaveSitDownAction("PlayerFollowerChairHandler.RemoveFollower")
        }
    }
    ExitSitDownDueToOverlap()
    {
        this.SRS()
    }
    ExitSitDownDueToPlayerMove()
    {
        this.SRS()
    }
    RecallChairDueToTickGroundCheck()
    {
        this.cRS("PlayerFollowerChairHandler.TickGroundCheck")
    }
    HideChairDueToLeaveRange(e, i)
    {
        i === this.lAM && this.IsChairShown && this.fAM(e) && this.vRS("PlayerFollowerChairHandler.AutoHide")
    }
    CleanupCurrentChair()
    {
        var e, i;
        this.ChairCreatureDataId <= 0 || (e = this.ChairCreatureDataId; this.IsChairShown && this.iqM(!1, "PlayerFollowerChairHandler.CleanupCurrentChair"); this.JOM.StopRemoteVisibility(); this.IsLocalOwner() && (this.CAM(); this.ERS(); this.mRS(); this.ixS(); this.CRS(); this.IRS(!0, "PlayerFollowerChairHandler.CleanupCurrentChair"); this.SRS(); this.MRS()), (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) && (this.ChangeChairPerformanceState(i, 0); this.SetChairPerformanceControlledExternally(i, !1), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i, !1, "PlayerFollowerChairHandler.ReplaceHide", !1)); this.pAM(); this.IsChairShown = !1; this.ChairCreatureDataId = 0; this.ZUS = void 0; this._AM = void 0, ChairPresentationNet_1.ChairPresentationNet.RemoveSnapshot(this.OwnerPlayerId, e))
    }
    OnClear()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.bFM);
        this.PFM && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AnyCharGravityDirectChanged; this.M6c), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart; this.ddu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ScenePlayerChanged; this.tqM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ReConnectSuccess; this.rqM); this.PFM = !1);
        this.UFM();
        this.JOM.StopRemoteVisibility();
        this.IsLocalOwner() && (this.CAM(); this.ERS(); this.mRS(); this.ixS(); this.CRS(), ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(31)?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.OnClear"); this.SRS(); this.IRS(!0, "PlayerFollowerChairHandler.OnClear"); this.MRS());
        this.rRS.Dispose();
        this.ChairCreatureDataId = 0;
        this.IsChairShown = !1;
        this.ZUS = void 0;
        this._AM = void 0;
        this.RFM = !1;
        this.pAM();
        this.qtg.forEach(e =>
        {
            e.Cancel()
        });
        this.qtg.clear()
    }
    SummonChair()
    {
        var e, i, t, r, o;
        ChairSummonEvaluator_1.ChairSummonEvaluator.DebugDraw || this.rRS.StopDebugDraw();
        this.AFM() && (this.ChairCreatureDataId <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体尚未就绪, 无法召唤") : (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) ? (i = this.GetChairConfig(e)) ? i.IsLoaded ? this.TRS(e, i) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 范围内已存在椅子, 本次召唤直接失败"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)) : (i = this.RRS(e, i)) && (this.IsChairShown && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子已召唤, 先立刻隐藏再重新召唤"); this.vRS("PlayerFollowerChairHandler.ReSummonHide")); this.CAM(); this.ERS(); this.mRS(); this.ixS(); this.CRS(); r = (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(3), t && r ? (o = ++this.lAM; this.sRS = r; this.nRS = r.DisableActor("PlayerFollowerChairHandler.SummonChairHideRole"); this.LRS(e, i); this._RS = e; this.uRS = t; this.dAM = o; this.wRS(t, o)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 缺少玩家组件, 无法召唤自动坐下"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子配置尚未加载完成, 跳过本次召唤") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体缺少配置组件或类型非椅子, 无法召唤") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤时找不到椅子实体", ["CreatureDataId";
this.ChairCreatureDataId]))
    }
    wRS(e, t)
    {
        this.lRS || (this.mAM = (e, i) =>
        {
            this.dRS(e, i, t)
        }, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSkillEnd; this.mAM); this.lRS = !0)
    }
    mRS()
    {
        this.lRS && (this.uRS?.Valid && this.mAM && EventSystem_1.EventSystem.RemoveWithTarget(this.uRS, EventDefine_1.EEventName.OnSkillEnd; this.mAM); this.lRS = !1; this.mAM = void 0; this._RS = void 0; this.uRS = void 0; this.dAM = 0)
    }
    dRS(e, i, t)
    {
        var r, o, a;
        i === SUMMON_CHAIR_SKILL_ID && t === this.lAM && t === this.dAM && (i = this.uRS; r = this._RS; this.mRS(); o = !0 === r?.Valid && this.fAM(r), i?.Valid && r?.Valid && o ? void 0 !== (a = i.GetComponent(46)?.GetSkill(SUMMON_CHAIR_SKILL_ID)?.EndSkillInfo?.Reason) && a !== Protocol_1.Aki.Protocol.rR_.Proto_EEndSkillReason_Default ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能被打断, 放弃坐下并回滚重显角色", ["EndReason", a]); this.gRS(r)) : this.fRS(r, i, t) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能结束时玩家或椅子实体已失效或椅子已不归当前事务, 放弃坐下并回滚"), r?.Valid && o ? this.gRS(r) : (this.CAM(); this.CRS())))
    }
    fRS(t, r, o)
    {
        if (o === this.lAM)
        {
            var e = r.GetComponent(3);
            i = r.GetComponent(31);
            a = r.GetComponent(227);
            if (e && i && a)
            {
                var h = i.EnterSitDownAction(t, CHAIR_SIT_DOWN_TYPE);
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill] 召唤技能结束, 发起自动坐下", ["ChairId", t.Id], ["ChairActive", t.Active], ["SitSuccess", h]), h)
                {
                    i.ApplySummonSitDownLock("PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill");
                    this.IRS(!1, "PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill"), e.Valid && (e.EnableActor(this.nRS); this.PRS(e));
                    this.nRS = 0;
                    this.sRS = void 0;
                    this.ARS(t, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill] 已注册坐下.持续 tag 监听, 等待服务器下发", ["ChairId", t.Id], ["TimeoutMs", SIT_DOWN_COMPLETE_TIMEOUT_MS]);
                    const s = a.ListenForTagAddOrRemove(30322312, (e, i) =>
                    {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 坐下.持续 tag 变更回调", ["tagId", e], ["tagExist", i]);
                        o === this.lAM && this.aRS === s && i && this.vAM(t, r) && this.bRS(t, r, o, s)
                    });
                    l = (this.aRS = s, TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        this.hRS === l && (this.hRS = void 0);
                        o === this.lAM && t.Valid && this.fAM(t) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 坐下完成超时, 回滚重显角色"); this.ERS(); this.gRS(t))
                    }, SIT_DOWN_COMPLETE_TIMEOUT_MS));
                    this.hRS = l
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 自动坐下发起失败, 回滚重显角色");
                this.gRS(t), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能结束后缺少玩家组件, 无法发起坐下, 回滚重显角色");
            this.gRS(t), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
        }
    }
    vAM(e, i)
    {
        return !!(i.Valid && e.Valid && this.fAM(e)) && !0 === (i = i.GetComponent(31))?.IsSitDown && i.Chair === e
    }
    bRS(e, i, t, r)
    {
        t === this.lAM && this.aRS === r && this.vAM(e, i) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.OnSitDownComplete] 坐下落位完成, 落位收尾", ["ChairId", e.Id], ["ChairValid", e.Valid]); this.ERS(); i.GetComponent(31)?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.OnSitDownComplete"); this.oxS(e, i, t); this.IRS(!0, "PlayerFollowerChairHandler.OnSitDownComplete"); this.iqM(!0, "PlayerFollowerChairHandler.OnSitDownComplete"); this.DRS())
    }
    oxS(o, e, a)
    {
        var i = e?.GetComponent(227);
        const h = e?.GetComponent(31);
        if (e && i && h && (this.ZOM !== e || this.eqM !== a || !this.exS))
        {
            this.ixS();
            const s = i.ListenForTagAddOrRemove(30322312, (e, i) =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.StartListenSitDownLeave] 坐下.持续 tag 回调", ["TagId", e], ["TagExist", i], ["ChairValid", o.Valid]);
                var e = a !== this.lAM;
                t = this.exS !== s;
                r = h.Chair !== o;
                e || t || !o.Valid || r || (this.ChangeChairPerformanceState(o, i ? 1 : 2), i && this.iqM(!0, "PlayerFollowerChairHandler.SitDownLeaveReSit"))
            });
            this.exS = s;
            this.ZOM = e;
            this.eqM = a;
            h.Chair === o && i.HasTag(30322312) && (this.ChangeChairPerformanceState(o, 1); this.iqM(!0, "PlayerFollowerChairHandler.SitDownLeaveRebind"))
        }
    }
    ixS()
    {
        var e = this.exS;
        this.exS = void 0;
        this.ZOM = void 0;
        this.eqM = 0, e?.EndTask()
    }
    ARS(e, i)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.ShowChair] 显示椅子", ["ChairId", e.Id]);
        this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !0, "PlayerFollowerChairHandler.SummonChair", !1);
        this.IsChairShown = !0;
        this.iqM(!0, "PlayerFollowerChairHandler.ShowChair"), TimerSystem_1.TimerSystem.Next(() =>
        {
            i === this.lAM && e.Valid && this.IsChairShown && this.fAM(e) && this.ChangeChairPerformanceState(e, 1)
        })
    }
    ChangeChairPerformanceState(e, i)
    {
        var t = e.GetComponent(1);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.ChangeChairPerformanceState] 切换椅子表现状态", ["ChairState", i]), (0, RegisterComponent_1.isComponentInstance)(t, 224) && (this.yAM(e); e = CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE[i], -1 === t.GetSceneInteractionLevelHandleId() ? (t.LoadSceneInteractionLevel(e, !1); this.ZUS = i; this._AM = i) : this.ZUS !== i && (this.ZUS = i; this.k$M = 0, t.SwitchToState(e, !0, !1)))
    }
    yAM(e)
    {
        this.uAM !== e && (this.pAM(); this.ZUS = void 0; this._AM = void 0, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSceneInteractionStateReached; this.gAM); this.uAM = e)
    }
    pAM()
    {
        this.O$M && (TimerSystem_1.TimerSystem.Remove(this.O$M); this.O$M = void 0);
        this.G$M = void 0;
        this.k$M = 0;
        this.uAM && (EventSystem_1.EventSystem.RemoveWithTarget(this.uAM, EventDefine_1.EEventName.OnSceneInteractionStateReached; this.gAM); this.uAM = void 0)
    }
    q$M()
    {
        this.G$M = this.ZUS;
        this.O$M || (this.O$M = TimerSystem_1.TimerSystem.Next(() =>
        {
            this.O$M = void 0;
            this.F$M()
        }))
    }
    F$M()
    {
        var e;
        i = this.G$M;
        (this.G$M = void 0) !== i && i === this.ZUS && (e = this.uAM?.GetComponent(1), (0, RegisterComponent_1.isComponentInstance)(e, 224)) && (-1 === (e = e.GetSceneInteractionLevelHandleId()) || this._AM === i ? this.k$M = 0 : this.k$M >= CHAIR_CONVERGE_MAX_RETRY_COUNT ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[PlayerFollowerChairHandler.ExecuteChairConverge] 检测到状态反复切换疑似死循环, 中断本次切换;
            请排查椅子状态资产 IsForceSetState / TransitionMap 配置 ",["
            handle ",e],["
            reached ";
            this._AM], ["targetPerformanceState", i], ["retryCount";
this.k$M]): (this.k$M++, SceneInteractionManager_1.SceneInteractionManager.Get().SwitchSceneInteractionToState(e, CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE[i], !0, !0, !1)))
}
SetChairPerformanceControlledExternally(e, i)
{
    e = e.GetComponent(151);
    e && e.SetPerformanceStateControlledExternally(i)
}
gRS(e)
{
    this.CAM();
    this.ERS();
    this.mRS();
    this.CRS();
    this.IRS(!0, "PlayerFollowerChairHandler.RollbackSummon");
    this.SRS(), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.RollbackSummon", !1);
    this.iqM(!1, "PlayerFollowerChairHandler.RollbackSummon");
    this.IsChairShown = !1
}
CRS()
{
    this.sRS?.Valid && this.sRS.EnableActor(this.nRS);
    this.nRS = 0;
    this.sRS = void 0
}
ERS()
{
    this.aRS?.EndTask();
    this.aRS = void 0;
    this.hRS && (TimerSystem_1.TimerSystem.Remove(this.hRS); this.hRS = void 0)
}
CAM()
{
    ++this.lAM;
    this.dAM = 0
}
GetChairConfig(e)
{
    return e.GetComponent(393)?.ChairConfig
}
TRS(e, i)
{
    var t, r;
    i = i.ReSummonBlockDistanceSquared;
    return !(i <= 0 || !this.IsChairShown || (t = e.GetComponent(1); r = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(1), !t) || !r) && Vector_1.Vector.DistSquared(t.ActorLocationProxy, r.ActorLocationProxy) <= i
}
RRS(e, i)
{
    e = this.rRS.Evaluate(e, i);
    if (e.Success)
    {
        var t = ChairPresentationNet_1.ChairPresentationNet.FindNearbyShownChair(this.ChairCreatureDataId, e.FinalLocation, i.MinDistanceToOtherChairSquared);
        if (!t) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子召唤距离过近", ["MinDistanceToOtherChair", Math.sqrt(i.MinDistanceToOtherChairSquared)], ["NearbyPlayerId", t.PlayerId], ["NearbyChairCreatureDataId", t.ChairCreatureDataId])
    }
    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤选点失败: " + e.FailReason);
    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
}
LRS(e, i)
{
    e.GetComponent(1)?.SetActorLocationAndRotation(i.FinalLocation.ToUeVector(), Rotator_1.Rotator.Create(0, i.Yaw, 0).ToUeRotator(), "ChairSummonRelocate")
}
iqM(e, i)
{
    !this.IsLocalOwner() || this.OwnerPlayerId <= 0 || this.ChairCreatureDataId <= 0 || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 上报椅子表现", ["IsShow", e], ["Reason", i]), e ? (i = (ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity)?.GetComponent(1)) && ChairPresentationNet_1.ChairPresentationNet.SendChairPresentationPush(this.ChairCreatureDataId, e, i.ActorLocationProxy, i.ActorRotationProxy) : ChairPresentationNet_1.ChairPresentationNet.SendChairPresentationPush(this.ChairCreatureDataId, !1))
}
bHM()
{
    var e, i;
    !this.exS || this.ChairCreatureDataId <= 0 || (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity; i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity, e?.Valid && i?.Valid && this.oxS(e, i; this.lAM))
}
vRS(e)
{
    this.CAM();
    this.ERS();
    this.mRS();
    this.ixS();
    this.CRS();
    this.IRS(!0, "PlayerFollowerChairHandler.HideChair: " + e);
    this.SRS();
    this.MRS();
    var i = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity;
    i && (this.ChangeChairPerformanceState(i, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i, !1, e, !1));
    this.iqM(!1, e);
    this.IsChairShown = !1
}
PRS(e)
{
    this.Srn && e?.Valid && e.Actor.CharRenderingComponent?.AddMaterialControllerDataGroup(this.Srn)
}
IRS(e, i)
{
    var t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent;
    t && t.IsFollowing !== e && (t.IsFollowing = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] SetCameraFollowing", ["Follow", e], ["Reason", i])
}
DRS()
{
    this.DHM()
}
MRS()
{
    this.AHM()
}
DHM()
{
    var e, i;
    this.PHM || (i = (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) ? this.GetChairConfig(e) : void 0, e && i && (this.PHM = ChairMonitor_1.ChairMonitor.Create(e, i, this; this.lAM)))
}
AHM()
{
    this.PHM?.Dispose();
    this.PHM = void 0;
    this.x$M = !1
}
}
exports.PlayerFollowerChairHandler = PlayerFollowerChairHandler;
class PlayerFollowerChairHandlerFactory
{
    Create(e)
    {
        return PlayerFollowerChairHandler.Create(e)
    }
}
exports.PlayerFollowerChairHandlerFactory = PlayerFollowerChairHandlerFactory;
exports.playerFollowerChairHandlerFactory = new PlayerFollowerChairHandlerFactory;
//# sourceMappingURL=PlayerFollowerChairHandler.js.map
