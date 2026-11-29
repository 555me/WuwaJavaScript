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
        return !0 === e.EntityHandle.Entity?.GetComponent(400)?.IsChair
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
        this.lcE = void 0;
        this.ZmE = !1;
        this.vYM = void 0;
        this.j7M = 0;
        this.QxS = new ChairSummonEvaluator_1.ChairSummonEvaluator;
        this.IsChairShown = !1;
        this.k3S = void 0;
        this.$7M = void 0;
        this.W7M = void 0;
        this.egE = 0;
        this.tgE = void 0;
        this.igE = void 0;
        this.Srn = void 0;
        this.YxS = 0;
        this.zxS = void 0;
        this.JxS = void 0;
        this.G3S = void 0;
        this.yYM = void 0;
        this.SYM = 0;
        this.ZxS = void 0;
        this.eBS = !1;
        this.tBS = void 0;
        this.iBS = void 0;
        this.Q7M = 0;
        this.X7M = void 0;
        this.eeE = !1;
        this.teE = void 0;
        this.ieE = 0;
        this.reE = !1;
        this.M6c = (e, i, t) =>
        {
            var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
            r && r === e && !t && this.rBS("PlayerFollowerChairHandler.GravityChanged")
        };
        this.ddu = e =>
        {
            this.eeE = "LevelD" !== e.PlotLevel;
            this.eeE && this.rBS("PlayerFollowerChairHandler.EnterPlot")
        };
        this.hWe = () =>
        {
            this.eeE = !1
        };
        this.ZMy = () =>
        {
            this.rBS("PlayerFollowerChairHandler.RestrictCondition")
        };
        this.oeE = (e, i) =>
        {
            var t = this.W7M;
            t && i.Entity === t && this.z7M(t) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体被直接移除, 清理坐下与召唤状态", ["CreatureDataId";
this.ChairCreatureDataId], ["RemoveType", e]); this.IsLocalOwner() && (this.IsChairShown && this.EYM(!1, "PlayerFollowerChairHandler.ChairEntityRemoved"); this.J7M(); this.mBS(); this.nBS(); this.q3S(); this.hBS(); this.gBS(!0, "PlayerFollowerChairHandler.ChairEntityRemoved"); this.cBS(t); this.dBS()); this.vYM.StopRemoteVisibility(); this.Z7M(); this.IsChairShown = !1; this.k3S = void 0; this.$7M = void 0)
        };
        this.xie = (e, i) =>
        {
            var i = i?.Entity ?? this.yYM;
            t = i?.GetComponent(31);
            r = !!t?.Chair && this.z7M(t.Chair);
            this.eBS || !!this.zxS || !!this.JxS || r && t?.IsSitDown ? (this.cBS(void 0, i); this.rBS("PlayerFollowerChairHandler.ChangeRole")) : !this.G3S || this.ChairCreatureDataId <= 0 || (r = e?.Entity; t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity, r?.Valid && t?.Valid && this.N3S(t, r; this.j7M))
        };
        this.Y7M = (e, i) =>
        {
            var t = this.W7M?.GetComponent(1);
            (0, RegisterComponent_1.isComponentInstance)(t, 226) && t.GetSceneInteractionLevelHandleId() === e && (t = SCENE_STATE_TO_CHAIR_PERFORMANCE_STATE[i], Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.OnChairStateReached] 椅子状态机到达目标态", ["handle", e], ["sceneState", i], ["realPerformanceState", t]), void 0 !== t) && (this.$7M = t, void 0 === this.k3S || t === this.k3S ? this.egE = 0 : this.rgE())
        };
        this.MYM = () =>
        {
            this.EYM(this.IsChairShown, "PlayerFollowerChairHandler.ScenePlayerChanged")
        };
        this.IYM = () =>
        {
            this.EYM(this.IsChairShown, "PlayerFollowerChairHandler.ReConnectSuccess");
            this._cE()
        }
    }
    static Create(e)
    {
        const i = new PlayerFollowerChairHandler;
        i.OwnerPlayerId = e;
        i.vYM = new ChairRemotePresenter_1.ChairRemotePresenter(i);
        var e = ModelManager_1.ModelManager.PlotModel;
        return i.eeE = !0 === e?.IsInPlot && "LevelD" !== e.PlotConfig.PlotLevel, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, i.oeE), i.IsLocalOwner() && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AnyCharGravityDirectChanged, i.M6c), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, i.ddu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd, i.hWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, i.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ScenePlayerChanged, i.MYM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ReConnectSuccess, i.IYM); i.reE = !0, i.neE(); e = EffectUtil_1.EffectUtil.GetEffectPath(SceneTeamDefine_1.GO_BATTLE_MATERIAL), ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PD_CharacterControllerDataGroup_C; e =>
        {
            e && (i.Srn = e)
        })), i
    }
    IsLocalOwner()
    {
        var e = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0;
        return e <= 0 || this.OwnerPlayerId === e
    }
    lBS()
    {
        var e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(197);
        return !!e && !e.IsStandardGravity
    }
    seE()
    {
        let e = void 0;
        return this.lBS() ? e = "当前处于非常规重力" : this.eeE && (e = "当前处于非 D 级剧情"), !e || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, `[PlayerFollowerChairHandler] ${e}, 禁止召唤椅子`), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID), !1)
    }
    neE()
    {
        var e;
        i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(CHAIR_ITEM_ID).RestrictConditionGroupId;
        i <= 0 || (e = new LevelConditionRegistry_1.ConditionPassCallback(this.ZMy), LevelConditionRegistry_1.LevelConditionRegistry.RegisterConditionGroup(i, e) && (this.ieE = i; this.teE = e))
    }
    aeE()
    {
        this.ieE <= 0 || !this.teE || (LevelConditionRegistry_1.LevelConditionRegistry.UnRegisterConditionGroup(this.ieE; this.teE); this.ieE = 0; this.teE = void 0)
    }
    rBS(e)
    {
        this.ChairCreatureDataId <= 0 || this._BS(e)
    }
    HasFollower(e)
    {
        return this.ChairCreatureDataId === e
    }
    GetChairCreatureDataId()
    {
        return this.ChairCreatureDataId
    }
    z7M(e)
    {
        var i;
        return !(this.ChairCreatureDataId <= 0) && void 0 !== (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) && i === e
    }
    IsSummonedChairSitDownNotSettled(e)
    {
        return !!this.z7M(e) && 1 !== this.$7M
    }
    IsSummonedChairManualSitBlocked(e)
    {
        return !!this.z7M(e) && this.IsChairShown && 2 !== this.$7M
    }
    IsChairSpaceOccupied(e)
    {
        return !!this.z7M(e) && this.ZmE
    }
    SetChairSpaceOccupied(e, i, t, r)
    {
        var o;
        this.z7M(e) && (o = this.ZmE; this.ZmE = i; t = t?.IsValid() ? t : void 0; r = r?.IsValid() ? r : void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.SetChairSpaceOccupied] 椅子空间占用状态", ["ChairId", e.Id], ["ChairCreatureDataId";
this.ChairCreatureDataId], ["Occupied", i], ["Previous", o], ["TriggerActor", t], ["TriggerActorName", t?.GetName()], ["TriggerActorClass", t?.GetClass().GetName()], ["CurrentOccupantActor", r], ["CurrentOccupantActorName", r?.GetName()], ["CurrentOccupantActorClass", r?.GetClass().GetName()])
    }
    AddFollowerReceiver()
    {
        return {
            ReceiveExecute: i =>
            {
                var e = ModelManager_1.ModelManager.CreatureModel.GetEntity(i.CreatureDataId)?.Entity;
                this.ChairCreatureDataId === i.CreatureDataId && this.W7M === e && !0 === e?.Valid || this.qtg.has(i.CreatureDataId) || (e = WaitEntityTask_1.WaitEntityTask.Create(WAIT_REASON, i.CreatureDataId; e =>
                {
                    this.qtg.delete(i.CreatureDataId), e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(i.CreatureDataId)?.Entity) && !0 === e.GetComponent(400)?.IsChair && (0 < this.ChairCreatureDataId && this.ChairCreatureDataId !== i.CreatureDataId && this.CleanupCurrentChair(); this.ChairCreatureDataId = i.CreatureDataId; this.SetChairPerformanceControlledExternally(e, !0); this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.InitHide", !1))
                }, IFollow_1.WAIT_FOLLOWER_TIME, !1, !0)) && this.qtg.set(i.CreatureDataId, e)
            }
        }
    }
    TryStartRemoteVisibilityByChairEntity(e)
    {
        this.vYM.TryStartRemoteVisibilityByChairEntity(e), ChairPresentationNet_1.ChairPresentationNet.ApplyCachedPresentation(this.OwnerPlayerId; this.ChairCreatureDataId, this) || this.vYM.TryRestoreFromEntityState(e)
    }
    TryRebindLocalChairEntity(e)
    {
        this.ChairCreatureDataId <= 0 || e.GetComponent(0)?.GetCreatureDataId() === this.ChairCreatureDataId && this.W7M !== e && (this.dBS(); this.IsChairShown = !1; this.SetChairPerformanceControlledExternally(e, !0); this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.RebindLocalChair", !1))
    }
    OnRemoteChairPresentationNotify(e, i, t, r)
    {
        this.vYM.OnRemotePresentationNotify(e, i, t, r)
    }
    RemoveFollowerReceiver()
    {
        return {
            ReceiveExecute: e =>
            {
                this.ChairCreatureDataId === e && (this.IsChairShown && this.EYM(!1, "PlayerFollowerChairHandler.RemoveFollower"); this.J7M(); this.mBS(); this.nBS(); this.q3S(); this.vYM.StopRemoteVisibility(); this.hBS(); this.gBS(!0, "PlayerFollowerChairHandler.RemoveFollower"); this.cBS(); this.dBS(), (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity) && (this.ChangeChairPerformanceState(i, 0); this.SetChairPerformanceControlledExternally(i, !1)); this.Z7M(); this.IsChairShown = !1; this.ChairCreatureDataId = 0; this.k3S = void 0; this.$7M = void 0);
                var i = this.qtg.get(e);
                i && (i.Cancel(); this.qtg.delete(e))
            }
        }
    }
    cBS(e, i)
    {
        i = (i ?? ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(31);
        if (i?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.ExitSitDown"), i?.IsSitDown)
        {
            if (i.Chair)
            {
                if (!this.z7M(i.Chair)) return
            }
            else if (!e || !this.z7M(e)) return;
            i.PreLeaveSitDownAction("PlayerFollowerChairHandler.RemoveFollower")
        }
    }
    ExitSitDownDueToOverlap()
    {
        this.cBS()
    }
    ExitSitDownDueToPlayerMove()
    {
        this.cBS()
    }
    RecallChairDueToTickGroundCheck()
    {
        this.rBS("PlayerFollowerChairHandler.TickGroundCheck")
    }
    HideChairDueToLeaveRange(e, i)
    {
        i === this.j7M && this.IsChairShown && this.z7M(e) && this._BS("PlayerFollowerChairHandler.AutoHide")
    }
    CleanupCurrentChair()
    {
        var e, i;
        this.ChairCreatureDataId <= 0 || (e = this.ChairCreatureDataId; this.IsChairShown && this.EYM(!1, "PlayerFollowerChairHandler.CleanupCurrentChair"); this.vYM.StopRemoteVisibility(); this.IsLocalOwner() && (this.J7M(); this.mBS(); this.nBS(); this.q3S(); this.hBS(); this.gBS(!0, "PlayerFollowerChairHandler.CleanupCurrentChair"); this.cBS(); this.dBS()), (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) && (this.ChangeChairPerformanceState(i, 0); this.SetChairPerformanceControlledExternally(i, !1), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i, !1, "PlayerFollowerChairHandler.ReplaceHide", !1)); this.Z7M(); this.IsChairShown = !1; this.ChairCreatureDataId = 0; this.k3S = void 0; this.$7M = void 0, ChairPresentationNet_1.ChairPresentationNet.RemoveSnapshot(this.OwnerPlayerId, e))
    }
    OnClear()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.oeE);
        this.reE && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AnyCharGravityDirectChanged; this.M6c), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart; this.ddu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ScenePlayerChanged; this.MYM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ReConnectSuccess; this.IYM); this.reE = !1);
        this.aeE();
        this.vYM.StopRemoteVisibility();
        this.IsLocalOwner() && (this.J7M(); this.mBS(); this.nBS(); this.q3S(); this.hBS(), ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(31)?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.OnClear"); this.cBS(); this.gBS(!0, "PlayerFollowerChairHandler.OnClear"); this.dBS());
        this.QxS.Dispose();
        this.ChairCreatureDataId = 0;
        this.IsChairShown = !1;
        this.k3S = void 0;
        this.$7M = void 0;
        this.eeE = !1;
        this.Z7M();
        this.qtg.forEach(e =>
        {
            e.Cancel()
        });
        this.qtg.clear()
    }
    SummonChair()
    {
        var e, i, t, r, o;
        ChairSummonEvaluator_1.ChairSummonEvaluator.DebugDraw || this.QxS.StopDebugDraw();
        this.seE() && (this.ChairCreatureDataId <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体尚未就绪, 无法召唤") : (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) ? (i = this.GetChairConfig(e)) ? i.IsLoaded ? this.fBS(e, i) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 范围内已存在椅子, 本次召唤直接失败"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)) : (i = this.CBS(e, i)) && (this.IsChairShown && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子已召唤, 先立刻隐藏再重新召唤"); this._BS("PlayerFollowerChairHandler.ReSummonHide")); this.J7M(); this.mBS(); this.nBS(); this.q3S(); this.hBS(); r = (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(3), t && r ? (o = ++this.j7M; this.zxS = r; this.YxS = r.DisableActor("PlayerFollowerChairHandler.SummonChairHideRole"); this.pBS(e, i); this.tBS = e; this.iBS = t; this.Q7M = o; this.vBS(t, o)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 缺少玩家组件, 无法召唤自动坐下"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子配置尚未加载完成, 跳过本次召唤") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体缺少配置组件或类型非椅子, 无法召唤") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤时找不到椅子实体", ["CreatureDataId";
this.ChairCreatureDataId]))
    }
    vBS(e, t)
    {
        this.eBS || (this.X7M = (e, i) =>
        {
            this.oBS(e, i, t)
        }, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSkillEnd; this.X7M); this.eBS = !0)
    }
    nBS()
    {
        this.eBS && (this.iBS?.Valid && this.X7M && EventSystem_1.EventSystem.RemoveWithTarget(this.iBS, EventDefine_1.EEventName.OnSkillEnd; this.X7M); this.eBS = !1; this.X7M = void 0; this.tBS = void 0; this.iBS = void 0; this.Q7M = 0)
    }
    oBS(e, i, t)
    {
        var r, o, a;
        i === SUMMON_CHAIR_SKILL_ID && t === this.j7M && t === this.Q7M && (i = this.iBS; r = this.tBS; this.nBS(); o = !0 === r?.Valid && this.z7M(r), i?.Valid && r?.Valid && o ? void 0 !== (a = i.GetComponent(46)?.GetSkill(SUMMON_CHAIR_SKILL_ID)?.EndSkillInfo?.Reason) && a !== Protocol_1.Aki.Protocol.rR_.Proto_EEndSkillReason_Default ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能被打断, 放弃坐下并回滚重显角色", ["EndReason", a]); this.sBS(r)) : this.aBS(r, i, t) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能结束时玩家或椅子实体已失效或椅子已不归当前事务, 放弃坐下并回滚"), r?.Valid && o ? this.sBS(r) : (this.J7M(); this.hBS())))
    }
    aBS(t, r, o)
    {
        if (o === this.j7M)
        {
            var e = r.GetComponent(3);
            i = r.GetComponent(31);
            a = r.GetComponent(229);
            if (e && i && a)
            {
                var h = i.EnterSitDownAction(t, CHAIR_SIT_DOWN_TYPE);
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill] 召唤技能结束, 发起自动坐下", ["ChairId", t.Id], ["ChairActive", t.Active], ["SitSuccess", h]), h)
                {
                    i.ApplySummonSitDownLock("PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill");
                    this.gBS(!1, "PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill"), e.Valid && (e.EnableActor(this.YxS); this.SBS(e));
                    this.YxS = 0;
                    this.zxS = void 0;
                    this.MBS(t, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill] 已注册坐下.持续 tag 监听, 等待服务器下发", ["ChairId", t.Id], ["TimeoutMs", SIT_DOWN_COMPLETE_TIMEOUT_MS]);
                    const s = a.ListenForTagAddOrRemove(30322312, (e, i) =>
                    {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 坐下.持续 tag 变更回调", ["tagId", e], ["tagExist", i]);
                        o === this.j7M && this.JxS === s && i && this.e9M(t, r) && this.yBS(t, r, o, s)
                    });
                    l = (this.JxS = s, TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        this.ZxS === l && (this.ZxS = void 0);
                        o === this.j7M && t.Valid && this.z7M(t) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 坐下完成超时, 回滚重显角色"); this.mBS(); this.sBS(t))
                    }, SIT_DOWN_COMPLETE_TIMEOUT_MS));
                    this.ZxS = l
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 自动坐下发起失败, 回滚重显角色");
                this.sBS(t), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能结束后缺少玩家组件, 无法发起坐下, 回滚重显角色");
            this.sBS(t), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
        }
    }
    e9M(e, i)
    {
        return !!(i.Valid && e.Valid && this.z7M(e)) && !0 === (i = i.GetComponent(31))?.IsSitDown && i.Chair === e
    }
    yBS(e, i, t, r)
    {
        t === this.j7M && this.JxS === r && this.e9M(e, i) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.OnSitDownComplete] 坐下落位完成, 落位收尾", ["ChairId", e.Id], ["ChairValid", e.Valid]); this.mBS(); i.GetComponent(31)?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.OnSitDownComplete"); this.N3S(e, i, t); this.gBS(!0, "PlayerFollowerChairHandler.OnSitDownComplete"); this.EYM(!0, "PlayerFollowerChairHandler.OnSitDownComplete"); this.EBS())
    }
    N3S(o, e, a)
    {
        var i = e?.GetComponent(229);
        const h = e?.GetComponent(31);
        if (e && i && h && (this.yYM !== e || this.SYM !== a || !this.G3S))
        {
            this.q3S();
            const s = i.ListenForTagAddOrRemove(30322312, (e, i) =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.StartListenSitDownLeave] 坐下.持续 tag 回调", ["TagId", e], ["TagExist", i], ["ChairValid", o.Valid]);
                var e = a !== this.j7M;
                t = this.G3S !== s;
                r = h.Chair !== o;
                e || t || !o.Valid || r || (this.ChangeChairPerformanceState(o, i ? 1 : 2), i && this.EYM(!0, "PlayerFollowerChairHandler.SitDownLeaveReSit"))
            });
            this.G3S = s;
            this.yYM = e;
            this.SYM = a;
            h.Chair === o && i.HasTag(30322312) && (this.ChangeChairPerformanceState(o, 1); this.EYM(!0, "PlayerFollowerChairHandler.SitDownLeaveRebind"))
        }
    }
    q3S()
    {
        var e = this.G3S;
        this.G3S = void 0;
        this.yYM = void 0;
        this.SYM = 0, e?.EndTask()
    }
    MBS(e, i)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.ShowChair] 显示椅子", ["ChairId", e.Id]);
        this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !0, "PlayerFollowerChairHandler.SummonChair", !1);
        this.IsChairShown = !0;
        this.EYM(!0, "PlayerFollowerChairHandler.ShowChair"), TimerSystem_1.TimerSystem.Next(() =>
        {
            i === this.j7M && e.Valid && this.IsChairShown && this.z7M(e) && this.ChangeChairPerformanceState(e, 1)
        })
    }
    ChangeChairPerformanceState(e, i)
    {
        var t = e.GetComponent(1);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.ChangeChairPerformanceState] 切换椅子表现状态", ["ChairState", i]), (0, RegisterComponent_1.isComponentInstance)(t, 226) && (this.t9M(e); e = CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE[i], -1 === t.GetSceneInteractionLevelHandleId() ? (t.LoadSceneInteractionLevel(e, !1); this.k3S = i; this.$7M = i) : this.k3S !== i && (this.k3S = i; this.egE = 0, t.SwitchToState(e, !0, !1)))
    }
    t9M(e)
    {
        this.W7M !== e && (this.Z7M(); this.k3S = void 0; this.$7M = void 0, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSceneInteractionStateReached; this.Y7M); this.W7M = e)
    }
    Z7M()
    {
        this.igE && (TimerSystem_1.TimerSystem.Remove(this.igE); this.igE = void 0);
        this.tgE = void 0;
        this.egE = 0;
        this.W7M && (EventSystem_1.EventSystem.RemoveWithTarget(this.W7M, EventDefine_1.EEventName.OnSceneInteractionStateReached; this.Y7M); this.W7M = void 0)
    }
    rgE()
    {
        this.tgE = this.k3S;
        this.igE || (this.igE = TimerSystem_1.TimerSystem.Next(() =>
        {
            this.igE = void 0;
            this.ogE()
        }))
    }
    ogE()
    {
        var e;
        i = this.tgE;
        (this.tgE = void 0) !== i && i === this.k3S && (e = this.W7M?.GetComponent(1), (0, RegisterComponent_1.isComponentInstance)(e, 226)) && (-1 === (e = e.GetSceneInteractionLevelHandleId()) || this.$7M === i ? this.egE = 0 : this.egE >= CHAIR_CONVERGE_MAX_RETRY_COUNT ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[PlayerFollowerChairHandler.ExecuteChairConverge] 检测到状态反复切换疑似死循环, 中断本次切换;
            请排查椅子状态资产 IsForceSetState / TransitionMap 配置 ",["
            handle ",e],["
            reached ";
            this.$7M], ["targetPerformanceState", i], ["retryCount";
this.egE]): (this.egE++, SceneInteractionManager_1.SceneInteractionManager.Get().SwitchSceneInteractionToState(e, CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE[i], !0, !0, !1)))
}
SetChairPerformanceControlledExternally(e, i)
{
    e = e.GetComponent(151);
    e && e.SetPerformanceStateControlledExternally(i)
}
sBS(e)
{
    this.J7M();
    this.mBS();
    this.nBS();
    this.hBS();
    this.gBS(!0, "PlayerFollowerChairHandler.RollbackSummon");
    this.cBS(), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.RollbackSummon", !1);
    this.EYM(!1, "PlayerFollowerChairHandler.RollbackSummon");
    this.IsChairShown = !1
}
hBS()
{
    this.zxS?.Valid && this.zxS.EnableActor(this.YxS);
    this.YxS = 0;
    this.zxS = void 0
}
mBS()
{
    this.JxS?.EndTask();
    this.JxS = void 0;
    this.ZxS && (TimerSystem_1.TimerSystem.Remove(this.ZxS); this.ZxS = void 0)
}
J7M()
{
    ++this.j7M;
    this.Q7M = 0
}
GetChairConfig(e)
{
    return e.GetComponent(400)?.ChairConfig
}
fBS(e, i)
{
    var t, r;
    i = i.ReSummonBlockDistanceSquared;
    return !(i <= 0 || !this.IsChairShown || (t = e.GetComponent(1); r = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(1), !t) || !r) && Vector_1.Vector.DistSquared(t.ActorLocationProxy, r.ActorLocationProxy) <= i
}
CBS(e, i)
{
    e = this.QxS.Evaluate(e, i);
    if (e.Success)
    {
        var t = ChairPresentationNet_1.ChairPresentationNet.FindNearbyShownChair(this.ChairCreatureDataId, e.FinalLocation, i.MinDistanceToOtherChairSquared);
        if (!t) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子召唤距离过近", ["MinDistanceToOtherChair", Math.sqrt(i.MinDistanceToOtherChairSquared)], ["NearbyPlayerId", t.PlayerId], ["NearbyChairCreatureDataId", t.ChairCreatureDataId])
    }
    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤选点失败: " + e.FailReason);
    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
}
pBS(e, i)
{
    e.GetComponent(1)?.SetActorLocationAndRotation(i.FinalLocation.ToUeVector(), Rotator_1.Rotator.Create(0, i.Yaw, 0).ToUeRotator(), "ChairSummonRelocate")
}
EYM(e, i)
{
    !this.IsLocalOwner() || this.OwnerPlayerId <= 0 || this.ChairCreatureDataId <= 0 || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 上报椅子表现", ["IsShow", e], ["Reason", i]), e ? (i = (ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity)?.GetComponent(1)) && ChairPresentationNet_1.ChairPresentationNet.SendChairPresentationPush(this.ChairCreatureDataId, e, i.ActorLocationProxy, i.ActorRotationProxy) : ChairPresentationNet_1.ChairPresentationNet.SendChairPresentationPush(this.ChairCreatureDataId, !1))
}
_cE()
{
    var e, i;
    !this.G3S || this.ChairCreatureDataId <= 0 || (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity; i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity, e?.Valid && i?.Valid && this.N3S(e, i; this.j7M))
}
_BS(e)
{
    this.J7M();
    this.mBS();
    this.nBS();
    this.q3S();
    this.hBS();
    this.gBS(!0, "PlayerFollowerChairHandler.HideChair: " + e);
    this.cBS();
    this.dBS();
    var i = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity;
    i && (this.ChangeChairPerformanceState(i, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i, !1, e, !1));
    this.EYM(!1, e);
    this.IsChairShown = !1
}
SBS(e)
{
    this.Srn && e?.Valid && e.Actor.CharRenderingComponent?.AddMaterialControllerDataGroup(this.Srn)
}
gBS(e, i)
{
    var t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent;
    t && t.IsFollowing !== e && (t.IsFollowing = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] SetCameraFollowing", ["Follow", e], ["Reason", i])
}
EBS()
{
    this.ucE()
}
dBS()
{
    this.ccE()
}
ucE()
{
    var e, i;
    this.lcE || (i = (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) ? this.GetChairConfig(e) : void 0, e && i && (this.lcE = ChairMonitor_1.ChairMonitor.Create(e, i, this; this.j7M)))
}
ccE()
{
    this.lcE?.Dispose();
    this.lcE = void 0;
    this.ZmE = !1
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
