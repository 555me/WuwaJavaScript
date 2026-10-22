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
ChairPresentationNet_1 = require("./ChairPresentationNet");
ChairRemotePresenter_1 = require("./ChairRemotePresenter");
ChairSummonEvaluator_1 = require("./ChairSummonEvaluator");
IFollow_1 = require("./IFollow");
WAIT_REASON = "PlayerFollowerChairHandler.AddFollower";
CHAIR_MONITOR_INTERVAL_MS = 500;
SUMMON_FAIL_TIP_TEXT_ID = "Flying_Tip_002";
CHAIR_SIT_DOWN_TYPE = 1;
CHAIR_ITEM_ID = 70360001;
SUMMON_CHAIR_SKILL_ID = 210062;
SIT_DOWN_COMPLETE_TIMEOUT_MS = 3e3;
CHAIR_CONVERGE_MAX_RECURSION_DEPTH = 2;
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
        this.Vjm = void 0;
        this.iRS = void 0;
        this.JOM = void 0;
        this.lAM = 0;
        this.rRS = new ChairSummonEvaluator_1.ChairSummonEvaluator;
        this.IsChairShown = !1;
        this.ZUS = void 0;
        this._AM = void 0;
        this.uAM = void 0;
        this.cAM = 0;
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
        this.M6c = (e, t, i) =>
        {
            var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
            r && r === e && !i && this.cRS("PlayerFollowerChairHandler.GravityChanged")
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
        this.bFM = (e, t) =>
        {
            var i = this.uAM;
            i && t.Entity === i && this.fAM(i) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体被直接移除, 清理坐下与召唤状态", ["CreatureDataId";
this.ChairCreatureDataId], ["RemoveType", e]); this.IsLocalOwner() && (this.IsChairShown && this.iqM(!1, "PlayerFollowerChairHandler.ChairEntityRemoved"); this.CAM(); this.ERS(); this.mRS(); this.ixS(); this.CRS(); this.IRS(!0, "PlayerFollowerChairHandler.ChairEntityRemoved"); this.SRS(i); this.MRS()); this.JOM.StopRemoteVisibility(); this.pAM(); this.IsChairShown = !1; this.ZUS = void 0; this._AM = void 0)
        };
        this.xie = (e, t) =>
        {
            var t = t?.Entity ?? this.ZOM;
            i = t?.GetComponent(31);
            r = !!i?.Chair && this.fAM(i.Chair);
            this.lRS || !!this.sRS || !!this.aRS || r && i?.IsSitDown ? (this.SRS(void 0, t); this.cRS("PlayerFollowerChairHandler.ChangeRole")) : !this.exS || this.ChairCreatureDataId <= 0 || (r = e?.Entity; i = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity, r?.Valid && i?.Valid && this.oxS(i, r; this.lAM))
        };
        this.gAM = (e, t) =>
        {
            var i = this.uAM?.GetComponent(1);
            if ((0, RegisterComponent_1.isComponentInstance)(i, 224) && i.GetSceneInteractionLevelHandleId() === e)
            {
                i = SCENE_STATE_TO_CHAIR_PERFORMANCE_STATE[t];
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.OnChairStateReached] 椅子状态机到达目标态", ["handle", e], ["sceneState", t], ["realPerformanceState", i]), void 0 !== i && (this._AM = i, void 0 !== this.ZUS) && i !== this.ZUS)
                    if (this.cAM >= CHAIR_CONVERGE_MAX_RECURSION_DEPTH) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[PlayerFollowerChairHandler.OnChairStateReached] 检测到状态收敛疑似死循环, 中断本次收敛;
                        请排查椅子状态资产 IsForceSetState / TransitionMap 配置 ",["
                        handle ",e],["
                        sceneState ",t],["
                        reached ",i],["
                        targetPerformanceState ";
                        this.ZUS], ["recursionDepth";
this.cAM]);
            else
            {
                this.cAM++;
                try
                {
                    SceneInteractionManager_1.SceneInteractionManager.Get().SwitchSceneInteractionToState(e, CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE[this.ZUS], !0, !0, !1)
                }
                finally
                {
                    this.cAM--
                }
            }
        }
    };
    this.tqM = () =>
    {
        this.iqM(this.IsChairShown, "PlayerFollowerChairHandler.ScenePlayerChanged")
    };
    this.rqM = () =>
    {
        this.iqM(this.IsChairShown, "PlayerFollowerChairHandler.ReConnectSuccess")
    }
}
static Create(e)
{
    const t = new PlayerFollowerChairHandler;
    t.OwnerPlayerId = e;
    t.JOM = new ChairRemotePresenter_1.ChairRemotePresenter(t);
    var e = ModelManager_1.ModelManager.PlotModel;
    return t.RFM = !0 === e?.IsInPlot && "LevelD" !== e.PlotConfig.PlotLevel, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, t.bFM), t.IsLocalOwner() && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AnyCharGravityDirectChanged, t.M6c), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, t.ddu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd, t.hWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, t.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ScenePlayerChanged, t.tqM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ReConnectSuccess, t.rqM); t.PFM = !0, t.DFM(); e = EffectUtil_1.EffectUtil.GetEffectPath(SceneTeamDefine_1.GO_BATTLE_MATERIAL), ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PD_CharacterControllerDataGroup_C; e =>
    {
        e && (t.Srn = e)
    })), t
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
    t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(CHAIR_ITEM_ID).RestrictConditionGroupId;
    t <= 0 || (e = new LevelConditionRegistry_1.ConditionPassCallback(this.ZMy), LevelConditionRegistry_1.LevelConditionRegistry.RegisterConditionGroup(t, e) && (this.LFM = t; this.wFM = e))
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
    var t;
    return !(this.ChairCreatureDataId <= 0) && void 0 !== (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) && t === e
}
IsSummonedChairSitDownNotSettled(e)
{
    return !!this.fAM(e) && 1 !== this._AM
}
IsSummonedChairManualSitBlocked(e)
{
    return !!this.fAM(e) && this.IsChairShown && 2 !== this._AM
}
AddFollowerReceiver()
{
    return {
        ReceiveExecute: t =>
        {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntity(t.CreatureDataId)?.Entity;
            this.ChairCreatureDataId === t.CreatureDataId && this.uAM === e && !0 === e?.Valid || this.qtg.has(t.CreatureDataId) || (e = WaitEntityTask_1.WaitEntityTask.Create(WAIT_REASON, t.CreatureDataId; e =>
            {
                this.qtg.delete(t.CreatureDataId), e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(t.CreatureDataId)?.Entity) && !0 === e.GetComponent(393)?.IsChair && (0 < this.ChairCreatureDataId && this.ChairCreatureDataId !== t.CreatureDataId && this.CleanupCurrentChair(); this.ChairCreatureDataId = t.CreatureDataId; this.SetChairPerformanceControlledExternally(e, !0); this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.InitHide", !1))
            }, IFollow_1.WAIT_FOLLOWER_TIME, !1, !0)) && this.qtg.set(t.CreatureDataId, e)
        }
    }
}
TryStartRemoteVisibilityByChairEntity(e)
{
    this.JOM.TryStartRemoteVisibilityByChairEntity(e), ChairPresentationNet_1.ChairPresentationNet.ApplyCachedPresentation(this.OwnerPlayerId; this.ChairCreatureDataId, this) || this.JOM.TryRestoreFromEntityState(e)
}
TryRebindLocalChairEntity(e)
{
    this.ChairCreatureDataId <= 0 || e.GetComponent(0)?.GetCreatureDataId() === this.ChairCreatureDataId && this.uAM !== e && (this.IsChairShown = !1; this.SetChairPerformanceControlledExternally(e, !0); this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.RebindLocalChair", !1))
}
OnRemoteChairPresentationNotify(e, t, i, r)
{
    this.JOM.OnRemotePresentationNotify(e, t, i, r)
}
RemoveFollowerReceiver()
{
    return {
        ReceiveExecute: e =>
        {
            this.ChairCreatureDataId === e && (this.IsChairShown && this.iqM(!1, "PlayerFollowerChairHandler.RemoveFollower"); this.CAM(); this.ERS(); this.mRS(); this.ixS(); this.JOM.StopRemoteVisibility(); this.CRS(); this.IRS(!0, "PlayerFollowerChairHandler.RemoveFollower"); this.SRS(); this.MRS(), (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity) && (this.ChangeChairPerformanceState(t, 0); this.SetChairPerformanceControlledExternally(t, !1)); this.pAM(); this.IsChairShown = !1; this.ChairCreatureDataId = 0; this.ZUS = void 0; this._AM = void 0);
            var t = this.qtg.get(e);
            t && (t.Cancel(); this.qtg.delete(e))
        }
    }
}
SRS(e, t)
{
    t = (t ?? ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(31);
    if (t?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.ExitSitDown"), t?.IsSitDown)
    {
        if (t.Chair)
        {
            if (!this.fAM(t.Chair)) return
        }
        else if (!e || !this.fAM(e)) return;
        t.PreLeaveSitDownAction("PlayerFollowerChairHandler.RemoveFollower")
    }
}
CleanupCurrentChair()
{
    var e, t;
    this.ChairCreatureDataId <= 0 || (e = this.ChairCreatureDataId; this.IsChairShown && this.iqM(!1, "PlayerFollowerChairHandler.CleanupCurrentChair"); this.JOM.StopRemoteVisibility(); this.IsLocalOwner() && (this.CAM(); this.ERS(); this.mRS(); this.ixS(); this.CRS(); this.IRS(!0, "PlayerFollowerChairHandler.CleanupCurrentChair"); this.SRS(); this.MRS()), (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) && (this.ChangeChairPerformanceState(t, 0); this.SetChairPerformanceControlledExternally(t, !1), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !1, "PlayerFollowerChairHandler.ReplaceHide", !1)); this.pAM(); this.IsChairShown = !1; this.ChairCreatureDataId = 0; this.ZUS = void 0; this._AM = void 0, ChairPresentationNet_1.ChairPresentationNet.RemoveSnapshot(this.OwnerPlayerId, e))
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
    var e, t, i, r, o;
    ChairSummonEvaluator_1.ChairSummonEvaluator.DebugDraw || this.rRS.StopDebugDraw();
    this.AFM() && (this.ChairCreatureDataId <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体尚未就绪, 无法召唤") : (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) ? (t = this.GetChairConfig(e)) ? t.IsLoaded ? this.TRS(e, t) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 范围内已存在椅子, 本次召唤直接失败"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)) : (t = this.RRS(e, t)) && (this.IsChairShown && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子已召唤, 先立刻隐藏再重新召唤"); this.vRS("PlayerFollowerChairHandler.ReSummonHide")); this.CAM(); this.ERS(); this.mRS(); this.ixS(); this.CRS(); r = (i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(3), i && r ? (o = ++this.lAM; this.sRS = r; this.nRS = r.DisableActor("PlayerFollowerChairHandler.SummonChairHideRole"); this.LRS(e, t); this._RS = e; this.uRS = i; this.dAM = o; this.wRS(i, o)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 缺少玩家组件, 无法召唤自动坐下"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子配置尚未加载完成, 跳过本次召唤") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体缺少配置组件或类型非椅子, 无法召唤") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤时找不到椅子实体", ["CreatureDataId";
this.ChairCreatureDataId]))
}
wRS(e, i)
{
    this.lRS || (this.mAM = (e, t) =>
    {
        this.dRS(e, t, i)
    }, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSkillEnd; this.mAM); this.lRS = !0)
}
mRS()
{
    this.lRS && (this.uRS?.Valid && this.mAM && EventSystem_1.EventSystem.RemoveWithTarget(this.uRS, EventDefine_1.EEventName.OnSkillEnd; this.mAM); this.lRS = !1; this.mAM = void 0; this._RS = void 0; this.uRS = void 0; this.dAM = 0)
}
dRS(e, t, i)
{
    var r, o, a;
    t === SUMMON_CHAIR_SKILL_ID && i === this.lAM && i === this.dAM && (t = this.uRS; r = this._RS; this.mRS(); o = !0 === r?.Valid && this.fAM(r), t?.Valid && r?.Valid && o ? void 0 !== (a = t.GetComponent(46)?.GetSkill(SUMMON_CHAIR_SKILL_ID)?.EndSkillInfo?.Reason) && a !== Protocol_1.Aki.Protocol.rR_.Proto_EEndSkillReason_Default ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能被打断, 放弃坐下并回滚重显角色", ["EndReason", a]); this.gRS(r)) : this.fRS(r, t, i) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能结束时玩家或椅子实体已失效或椅子已不归当前事务, 放弃坐下并回滚"), r?.Valid && o ? this.gRS(r) : (this.CAM(); this.CRS())))
}
fRS(i, r, o)
{
    if (o === this.lAM)
    {
        var e = r.GetComponent(3);
        t = r.GetComponent(31);
        a = r.GetComponent(227);
        if (e && t && a)
        {
            var s = t.EnterSitDownAction(i, CHAIR_SIT_DOWN_TYPE);
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill] 召唤技能结束, 发起自动坐下", ["ChairId", i.Id], ["ChairActive", i.Active], ["SitSuccess", s]), s)
            {
                t.ApplySummonSitDownLock("PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill");
                this.IRS(!1, "PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill"), e.Valid && (e.EnableActor(this.nRS); this.PRS(e));
                this.nRS = 0;
                this.sRS = void 0;
                this.ARS(i, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill] 已注册坐下.持续 tag 监听, 等待服务器下发", ["ChairId", i.Id], ["TimeoutMs", SIT_DOWN_COMPLETE_TIMEOUT_MS]);
                const h = a.ListenForTagAddOrRemove(30322312, (e, t) =>
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 坐下.持续 tag 变更回调", ["tagId", e], ["tagExist", t]);
                    o === this.lAM && this.aRS === h && t && this.vAM(i, r) && this.bRS(i, r, o, h)
                });
                l = (this.aRS = h, TimerSystem_1.TimerSystem.Delay(() =>
                {
                    this.hRS === l && (this.hRS = void 0);
                    o === this.lAM && i.Valid && this.fAM(i) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 坐下完成超时, 回滚重显角色"); this.ERS(); this.gRS(i))
                }, SIT_DOWN_COMPLETE_TIMEOUT_MS));
                this.hRS = l
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 自动坐下发起失败, 回滚重显角色");
            this.gRS(i), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能结束后缺少玩家组件, 无法发起坐下, 回滚重显角色");
        this.gRS(i), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
    }
}
vAM(e, t)
{
    return !!(t.Valid && e.Valid && this.fAM(e)) && !0 === (t = t.GetComponent(31))?.IsSitDown && t.Chair === e
}
bRS(e, t, i, r)
{
    i === this.lAM && this.aRS === r && this.vAM(e, t) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.OnSitDownComplete] 坐下落位完成, 落位收尾", ["ChairId", e.Id], ["ChairValid", e.Valid]); this.ERS(); t.GetComponent(31)?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.OnSitDownComplete"); this.oxS(e, t, i); this.IRS(!0, "PlayerFollowerChairHandler.OnSitDownComplete"); this.iqM(!0, "PlayerFollowerChairHandler.OnSitDownComplete"); this.DRS(i))
}
oxS(o, e, a)
{
    var t = e?.GetComponent(227);
    const s = e?.GetComponent(31);
    if (e && t && s && (this.ZOM !== e || this.eqM !== a || !this.exS))
    {
        this.ixS();
        const h = t.ListenForTagAddOrRemove(30322312, (e, t) =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.StartListenSitDownLeave] 坐下.持续 tag 回调", ["TagId", e], ["TagExist", t], ["ChairValid", o.Valid]);
            var e = a !== this.lAM;
            i = this.exS !== h;
            r = s.Chair !== o;
            e || i || !o.Valid || r || (this.ChangeChairPerformanceState(o, t ? 1 : 2), t && this.iqM(!0, "PlayerFollowerChairHandler.SitDownLeaveReSit"))
        });
        this.exS = h;
        this.ZOM = e;
        this.eqM = a;
        s.Chair === o && t.HasTag(30322312) && (this.ChangeChairPerformanceState(o, 1); this.iqM(!0, "PlayerFollowerChairHandler.SitDownLeaveRebind"))
    }
}
ixS()
{
    var e = this.exS;
    this.exS = void 0;
    this.ZOM = void 0;
    this.eqM = 0, e?.EndTask()
}
ARS(e, t)
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.ShowChair] 显示椅子", ["ChairId", e.Id]);
    this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !0, "PlayerFollowerChairHandler.SummonChair", !1);
    this.IsChairShown = !0;
    this.iqM(!0, "PlayerFollowerChairHandler.ShowChair"), TimerSystem_1.TimerSystem.Next(() =>
    {
        t === this.lAM && e.Valid && this.IsChairShown && this.fAM(e) && this.ChangeChairPerformanceState(e, 1)
    })
}
ChangeChairPerformanceState(e, t)
{
    var i = e.GetComponent(1);
    Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.ChangeChairPerformanceState] 切换椅子表现状态", ["ChairState", t]), (0, RegisterComponent_1.isComponentInstance)(i, 224) && (this.yAM(e); e = CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE[t], -1 === i.GetSceneInteractionLevelHandleId() ? (i.LoadSceneInteractionLevel(e, !1); this.ZUS = t; this._AM = t) : this.ZUS !== t && (this.ZUS = t, i.SwitchToState(e, !0, !1)))
}
yAM(e)
{
    this.uAM !== e && (this.pAM(); this.ZUS = void 0; this._AM = void 0, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSceneInteractionStateReached; this.gAM); this.uAM = e)
}
pAM()
{
    this.uAM && (EventSystem_1.EventSystem.RemoveWithTarget(this.uAM, EventDefine_1.EEventName.OnSceneInteractionStateReached; this.gAM); this.uAM = void 0)
}
SetChairPerformanceControlledExternally(e, t)
{
    e = e.GetComponent(151);
    e && e.SetPerformanceStateControlledExternally(t)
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
TRS(e, t)
{
    var i, r;
    t = t.ReSummonBlockDistanceSquared;
    return !(t <= 0 || !this.IsChairShown || (i = e.GetComponent(1); r = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(1), !i) || !r) && Vector_1.Vector.DistSquared(i.ActorLocationProxy, r.ActorLocationProxy) <= t
}
RRS(e, t)
{
    e = this.rRS.Evaluate(e, t);
    if (e.Success)
    {
        var i = ChairPresentationNet_1.ChairPresentationNet.FindNearbyShownChair(this.ChairCreatureDataId, e.FinalLocation, t.MinDistanceToOtherChairSquared);
        if (!i) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子召唤距离过近", ["MinDistanceToOtherChair", Math.sqrt(t.MinDistanceToOtherChairSquared)], ["NearbyPlayerId", i.PlayerId], ["NearbyChairCreatureDataId", i.ChairCreatureDataId])
    }
    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤选点失败: " + e.FailReason);
    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
}
LRS(e, t)
{
    e.GetComponent(1)?.SetActorLocationAndRotation(t.FinalLocation.ToUeVector(), Rotator_1.Rotator.Create(0, t.Yaw, 0).ToUeRotator(), "ChairSummonRelocate")
}
iqM(e, t)
{
    !this.IsLocalOwner() || this.OwnerPlayerId <= 0 || this.ChairCreatureDataId <= 0 || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 上报椅子表现", ["IsShow", e], ["Reason", t]), e ? (t = (ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity)?.GetComponent(1)) && ChairPresentationNet_1.ChairPresentationNet.SendChairPresentationPush(this.ChairCreatureDataId, e, t.ActorLocationProxy, t.ActorRotationProxy) : ChairPresentationNet_1.ChairPresentationNet.SendChairPresentationPush(this.ChairCreatureDataId, !1))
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
    var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity;
    t && (this.ChangeChairPerformanceState(t, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !1, e, !1));
    this.iqM(!1, e);
    this.IsChairShown = !1
}
PRS(e)
{
    this.Srn && e?.Valid && e.Actor.CharRenderingComponent?.AddMaterialControllerDataGroup(this.Srn)
}
IRS(e, t)
{
    var i = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent;
    i && i.IsFollowing !== e && (i.IsFollowing = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] SetCameraFollowing", ["Follow", e], ["Reason", t])
}
DRS(e)
{
    this.xRS();
    this.iRS && this.iRS.Valid() || (this.iRS = TimerSystem_1.TimerSystem.Forever(() =>
    {
        e === this.lAM && this.Yqr(e)
    }, CHAIR_MONITOR_INTERVAL_MS))
}
MRS()
{
    this.xRS();
    this.iRS && (TimerSystem_1.TimerSystem.Remove(this.iRS); this.iRS = void 0)
}
xRS()
{
    this.Vjm && (TimerSystem_1.TimerSystem.Remove(this.Vjm); this.Vjm = void 0)
}
Yqr(e)
{
    if (e === this.lAM)
    {
        const a = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity;
        var t = a?.GetComponent(1);
        i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        r = i?.GetComponent(1);
        if (t && r)
        {
            this.exS && this.ZOM !== i && this.eqM === e && this.oxS(a, i, e);
            var o = this.GetChairConfig(a);
            if (o)
            {
                const s = Vector_1.Vector.DistSquared(t.ActorLocationProxy, r.ActorLocationProxy);
                t = s <= o.HideDistanceSquared;
                r = i?.GetComponent(31);
                i = !0 === r?.IsSitDown && r.Chair === a;
                if (t || i) this.xRS();
                else if (!this.Vjm)
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 离开范围, 启动隐藏计时", ["Distance", Math.sqrt(s)]);
                    const h = TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        this.Vjm === h && (this.Vjm = void 0);
                        e === this.lAM && a.Valid && this.IsChairShown && this.fAM(a) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 离开范围计时结束, 隐藏椅子", ["Distance", Math.sqrt(s)]); this.vRS("PlayerFollowerChairHandler.AutoHide"))
                    }, o.HideDelayMs);
                    this.Vjm = h
                }
            }
        }
    }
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
