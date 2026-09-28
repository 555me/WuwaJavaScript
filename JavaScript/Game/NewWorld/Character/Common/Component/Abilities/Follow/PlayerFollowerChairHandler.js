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
        return !0 === e.EntityHandle.Entity?.GetComponent(391)?.IsChair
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
        this.WRM = void 0;
        this.vLM = !1;
        this.c0M = void 0;
        this.fdM = 0;
        this.CgS = new ChairSummonEvaluator_1.ChairSummonEvaluator;
        this.IsChairShown = !1;
        this.$vS = void 0;
        this.CdM = void 0;
        this.pdM = void 0;
        this.yLM = 0;
        this.SLM = void 0;
        this.MLM = void 0;
        this.Srn = void 0;
        this.vgS = 0;
        this.ygS = void 0;
        this.SgS = void 0;
        this.WvS = void 0;
        this.d0M = void 0;
        this.m0M = 0;
        this.MgS = void 0;
        this.EgS = !1;
        this.IgS = void 0;
        this.TgS = void 0;
        this.ydM = 0;
        this.SdM = void 0;
        this.KyM = !1;
        this.QyM = void 0;
        this.XyM = 0;
        this.YyM = !1;
        this.M6c = (e, i, t) =>
        {
            var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
            r && r === e && !t && this.RgS("PlayerFollowerChairHandler.GravityChanged")
        };
        this.ddu = e =>
        {
            this.KyM = "LevelD" !== e.PlotLevel;
            this.KyM && this.RgS("PlayerFollowerChairHandler.EnterPlot")
        };
        this.hWe = () =>
        {
            this.KyM = !1
        };
        this.fpy = () =>
        {
            this.RgS("PlayerFollowerChairHandler.RestrictCondition")
        };
        this.zyM = (e, i) =>
        {
            var t = this.pdM;
            t && i.Entity === t && this.EdM(t) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体被直接移除, 清理坐下与召唤状态", ["CreatureDataId";
this.ChairCreatureDataId], ["RemoveType", e]); this.IsLocalOwner() && (this.IsChairShown && this.f0M(!1, "PlayerFollowerChairHandler.ChairEntityRemoved"); this.IdM(); this.GgS(); this.wgS(); this.QvS(); this.AgS(); this.OgS(!0, "PlayerFollowerChairHandler.ChairEntityRemoved"); this.BgS(t); this.kgS()); this.c0M.StopRemoteVisibility(); this.TdM(); this.IsChairShown = !1; this.$vS = void 0; this.CdM = void 0)
        };
        this.xie = (e, i) =>
        {
            var i = i?.Entity ?? this.d0M;
            t = i?.GetComponent(31);
            r = !!t?.Chair && this.EdM(t.Chair);
            this.EgS || !!this.ygS || !!this.SgS || r && t?.IsSitDown ? (this.BgS(void 0, i); this.RgS("PlayerFollowerChairHandler.ChangeRole")) : !this.WvS || this.ChairCreatureDataId <= 0 || (r = e?.Entity; t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity, r?.Valid && t?.Valid && this.YvS(t, r; this.fdM))
        };
        this.MdM = (e, i) =>
        {
            var t = this.pdM?.GetComponent(1);
            (0, RegisterComponent_1.isComponentInstance)(t, 222) && t.GetSceneInteractionLevelHandleId() === e && (t = SCENE_STATE_TO_CHAIR_PERFORMANCE_STATE[i], Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.OnChairStateReached] 椅子状态机到达目标态", ["handle", e], ["sceneState", i], ["realPerformanceState", t]), void 0 !== t) && (this.CdM = t, void 0 === this.$vS || t === this.$vS ? this.yLM = 0 : this.ELM())
        };
        this.g0M = () =>
        {
            this.f0M(this.IsChairShown, "PlayerFollowerChairHandler.ScenePlayerChanged")
        };
        this.C0M = () =>
        {
            this.f0M(this.IsChairShown, "PlayerFollowerChairHandler.ReConnectSuccess");
            this.KRM()
        }
    }
    static Create(e)
    {
        const i = new PlayerFollowerChairHandler;
        i.OwnerPlayerId = e;
        i.c0M = new ChairRemotePresenter_1.ChairRemotePresenter(i);
        var e = ModelManager_1.ModelManager.PlotModel;
        return i.KyM = !0 === e?.IsInPlot && "LevelD" !== e.PlotConfig.PlotLevel, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, i.zyM), i.IsLocalOwner() && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AnyCharGravityDirectChanged, i.M6c), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, i.ddu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd, i.hWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, i.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ScenePlayerChanged, i.g0M), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ReConnectSuccess, i.C0M); i.YyM = !0, i.JyM(); e = EffectUtil_1.EffectUtil.GetEffectPath(SceneTeamDefine_1.GO_BATTLE_MATERIAL), ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PD_CharacterControllerDataGroup_C; e =>
        {
            e && (i.Srn = e)
        })), i
    }
    IsLocalOwner()
    {
        var e = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0;
        return e <= 0 || this.OwnerPlayerId === e
    }
    DgS()
    {
        var e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(196);
        return !!e && !e.IsStandardGravity
    }
    ZyM()
    {
        let e = void 0;
        return this.DgS() ? e = "当前处于非常规重力" : this.KyM && (e = "当前处于非 D 级剧情"), !e || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, `[PlayerFollowerChairHandler] ${e}, 禁止召唤椅子`), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID), !1)
    }
    JyM()
    {
        var e;
        i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(CHAIR_ITEM_ID).RestrictConditionGroupId;
        i <= 0 || (e = new LevelConditionRegistry_1.ConditionPassCallback(this.fpy), LevelConditionRegistry_1.LevelConditionRegistry.RegisterConditionGroup(i, e) && (this.XyM = i; this.QyM = e))
    }
    eSM()
    {
        this.XyM <= 0 || !this.QyM || (LevelConditionRegistry_1.LevelConditionRegistry.UnRegisterConditionGroup(this.XyM; this.QyM); this.XyM = 0; this.QyM = void 0)
    }
    RgS(e)
    {
        this.ChairCreatureDataId <= 0 || this.UgS(e)
    }
    HasFollower(e)
    {
        return this.ChairCreatureDataId === e
    }
    GetChairCreatureDataId()
    {
        return this.ChairCreatureDataId
    }
    EdM(e)
    {
        var i;
        return !(this.ChairCreatureDataId <= 0) && void 0 !== (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) && i === e
    }
    IsSummonedChairSitDownNotSettled(e)
    {
        return !!this.EdM(e) && 1 !== this.CdM
    }
    IsSummonedChairManualSitBlocked(e)
    {
        return !!this.EdM(e) && this.IsChairShown && 2 !== this.CdM
    }
    IsChairSpaceOccupied(e)
    {
        return !!this.EdM(e) && this.vLM
    }
    SetChairSpaceOccupied(e, i, t, r)
    {
        var o;
        this.EdM(e) && (o = this.vLM; this.vLM = i; t = t?.IsValid() ? t : void 0; r = r?.IsValid() ? r : void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.SetChairSpaceOccupied] 椅子空间占用状态", ["ChairId", e.Id], ["ChairCreatureDataId";
this.ChairCreatureDataId], ["Occupied", i], ["Previous", o], ["TriggerActor", t], ["TriggerActorName", t?.GetName()], ["TriggerActorClass", t?.GetClass().GetName()], ["CurrentOccupantActor", r], ["CurrentOccupantActorName", r?.GetName()], ["CurrentOccupantActorClass", r?.GetClass().GetName()])
    }
    AddFollowerReceiver()
    {
        return {
            ReceiveExecute: i =>
            {
                var e = ModelManager_1.ModelManager.CreatureModel.GetEntity(i.CreatureDataId)?.Entity;
                this.ChairCreatureDataId === i.CreatureDataId && this.pdM === e && !0 === e?.Valid || this.qtg.has(i.CreatureDataId) || (e = WaitEntityTask_1.WaitEntityTask.Create(WAIT_REASON, i.CreatureDataId; e =>
                {
                    this.qtg.delete(i.CreatureDataId), e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(i.CreatureDataId)?.Entity) && !0 === e.GetComponent(391)?.IsChair && (0 < this.ChairCreatureDataId && this.ChairCreatureDataId !== i.CreatureDataId && this.CleanupCurrentChair(); this.ChairCreatureDataId = i.CreatureDataId; this.SetChairPerformanceControlledExternally(e, !0); this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.InitHide", !1))
                }, IFollow_1.WAIT_FOLLOWER_TIME, !1, !0)) && this.qtg.set(i.CreatureDataId, e)
            }
        }
    }
    TryStartRemoteVisibilityByChairEntity(e)
    {
        this.c0M.TryStartRemoteVisibilityByChairEntity(e), ChairPresentationNet_1.ChairPresentationNet.ApplyCachedPresentation(this.OwnerPlayerId; this.ChairCreatureDataId, this) || this.c0M.TryRestoreFromEntityState(e)
    }
    TryRebindLocalChairEntity(e)
    {
        this.ChairCreatureDataId <= 0 || e.GetComponent(0)?.GetCreatureDataId() === this.ChairCreatureDataId && this.pdM !== e && (this.kgS(); this.IsChairShown = !1; this.SetChairPerformanceControlledExternally(e, !0); this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.RebindLocalChair", !1))
    }
    OnRemoteChairPresentationNotify(e, i, t, r)
    {
        this.c0M.OnRemotePresentationNotify(e, i, t, r)
    }
    RemoveFollowerReceiver()
    {
        return {
            ReceiveExecute: e =>
            {
                this.ChairCreatureDataId === e && (this.IsChairShown && this.f0M(!1, "PlayerFollowerChairHandler.RemoveFollower"); this.IdM(); this.GgS(); this.wgS(); this.QvS(); this.c0M.StopRemoteVisibility(); this.AgS(); this.OgS(!0, "PlayerFollowerChairHandler.RemoveFollower"); this.BgS(); this.kgS(), (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity) && (this.ChangeChairPerformanceState(i, 0); this.SetChairPerformanceControlledExternally(i, !1)); this.TdM(); this.IsChairShown = !1; this.ChairCreatureDataId = 0; this.$vS = void 0; this.CdM = void 0);
                var i = this.qtg.get(e);
                i && (i.Cancel(); this.qtg.delete(e))
            }
        }
    }
    BgS(e, i)
    {
        i = (i ?? ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(31);
        if (i?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.ExitSitDown"), i?.IsSitDown)
        {
            if (i.Chair)
            {
                if (!this.EdM(i.Chair)) return
            }
            else if (!e || !this.EdM(e)) return;
            i.PreLeaveSitDownAction("PlayerFollowerChairHandler.RemoveFollower")
        }
    }
    ExitSitDownDueToOverlap()
    {
        this.BgS()
    }
    ExitSitDownDueToPlayerMove()
    {
        this.BgS()
    }
    RecallChairDueToTickGroundCheck()
    {
        this.RgS("PlayerFollowerChairHandler.TickGroundCheck")
    }
    HideChairDueToLeaveRange(e, i)
    {
        i === this.fdM && this.IsChairShown && this.EdM(e) && this.UgS("PlayerFollowerChairHandler.AutoHide")
    }
    CleanupCurrentChair()
    {
        var e, i;
        this.ChairCreatureDataId <= 0 || (e = this.ChairCreatureDataId; this.IsChairShown && this.f0M(!1, "PlayerFollowerChairHandler.CleanupCurrentChair"); this.c0M.StopRemoteVisibility(); this.IsLocalOwner() && (this.IdM(); this.GgS(); this.wgS(); this.QvS(); this.AgS(); this.OgS(!0, "PlayerFollowerChairHandler.CleanupCurrentChair"); this.BgS(); this.kgS()), (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) && (this.ChangeChairPerformanceState(i, 0); this.SetChairPerformanceControlledExternally(i, !1), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i, !1, "PlayerFollowerChairHandler.ReplaceHide", !1)); this.TdM(); this.IsChairShown = !1; this.ChairCreatureDataId = 0; this.$vS = void 0; this.CdM = void 0, ChairPresentationNet_1.ChairPresentationNet.RemoveSnapshot(this.OwnerPlayerId, e))
    }
    OnClear()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.zyM);
        this.YyM && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AnyCharGravityDirectChanged; this.M6c), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart; this.ddu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ScenePlayerChanged; this.g0M), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ReConnectSuccess; this.C0M); this.YyM = !1);
        this.eSM();
        this.c0M.StopRemoteVisibility();
        this.IsLocalOwner() && (this.IdM(); this.GgS(); this.wgS(); this.QvS(); this.AgS(), ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(31)?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.OnClear"); this.BgS(); this.OgS(!0, "PlayerFollowerChairHandler.OnClear"); this.kgS());
        this.CgS.Dispose();
        this.ChairCreatureDataId = 0;
        this.IsChairShown = !1;
        this.$vS = void 0;
        this.CdM = void 0;
        this.KyM = !1;
        this.TdM();
        this.qtg.forEach(e =>
        {
            e.Cancel()
        });
        this.qtg.clear()
    }
    SummonChair()
    {
        var e, i, t, r, o;
        ChairSummonEvaluator_1.ChairSummonEvaluator.DebugDraw || this.CgS.StopDebugDraw();
        this.ZyM() && (this.ChairCreatureDataId <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体尚未就绪, 无法召唤") : (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) ? (i = this.GetChairConfig(e)) ? i.IsLoaded ? this.qgS(e, i) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 范围内已存在椅子, 本次召唤直接失败"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)) : (i = this.FgS(e, i)) && (this.IsChairShown && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子已召唤, 先立刻隐藏再重新召唤"); this.UgS("PlayerFollowerChairHandler.ReSummonHide")); this.IdM(); this.GgS(); this.wgS(); this.QvS(); this.AgS(); r = (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(3), t && r ? (o = ++this.fdM; this.ygS = r; this.vgS = r.DisableActor("PlayerFollowerChairHandler.SummonChairHideRole"); this.NgS(e, i); this.IgS = e; this.TgS = t; this.ydM = o; this.VgS(t, o)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 缺少玩家组件, 无法召唤自动坐下"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子配置尚未加载完成, 跳过本次召唤") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体缺少配置组件或类型非椅子, 无法召唤") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤时找不到椅子实体", ["CreatureDataId";
this.ChairCreatureDataId]))
    }
    VgS(e, t)
    {
        this.EgS || (this.SdM = (e, i) =>
        {
            this.LgS(e, i, t)
        }, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSkillEnd; this.SdM); this.EgS = !0)
    }
    wgS()
    {
        this.EgS && (this.TgS?.Valid && this.SdM && EventSystem_1.EventSystem.RemoveWithTarget(this.TgS, EventDefine_1.EEventName.OnSkillEnd; this.SdM); this.EgS = !1; this.SdM = void 0; this.IgS = void 0; this.TgS = void 0; this.ydM = 0)
    }
    LgS(e, i, t)
    {
        var r, o, a;
        i === SUMMON_CHAIR_SKILL_ID && t === this.fdM && t === this.ydM && (i = this.TgS; r = this.IgS; this.wgS(); o = !0 === r?.Valid && this.EdM(r), i?.Valid && r?.Valid && o ? void 0 !== (a = i.GetComponent(45)?.GetSkill(SUMMON_CHAIR_SKILL_ID)?.EndSkillInfo?.Reason) && a !== Protocol_1.Aki.Protocol.rR_.Proto_EEndSkillReason_Default ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能被打断, 放弃坐下并回滚重显角色", ["EndReason", a]); this.bgS(r)) : this.PgS(r, i, t) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能结束时玩家或椅子实体已失效或椅子已不归当前事务, 放弃坐下并回滚"), r?.Valid && o ? this.bgS(r) : (this.IdM(); this.AgS())))
    }
    PgS(t, r, o)
    {
        if (o === this.fdM)
        {
            var e = r.GetComponent(3);
            i = r.GetComponent(31);
            a = r.GetComponent(225);
            if (e && i && a)
            {
                var h = i.EnterSitDownAction(t, CHAIR_SIT_DOWN_TYPE);
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill] 召唤技能结束, 发起自动坐下", ["ChairId", t.Id], ["ChairActive", t.Active], ["SitSuccess", h]), h)
                {
                    i.ApplySummonSitDownLock("PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill");
                    this.OgS(!1, "PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill"), e.Valid && (e.EnableActor(this.vgS); this.jgS(e));
                    this.vgS = 0;
                    this.ygS = void 0;
                    this.$gS(t, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill] 已注册坐下.持续 tag 监听, 等待服务器下发", ["ChairId", t.Id], ["TimeoutMs", SIT_DOWN_COMPLETE_TIMEOUT_MS]);
                    const s = a.ListenForTagAddOrRemove(30322312, (e, i) =>
                    {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 坐下.持续 tag 变更回调", ["tagId", e], ["tagExist", i]);
                        o === this.fdM && this.SgS === s && i && this.wdM(t, r) && this.HgS(t, r, o, s)
                    });
                    l = (this.SgS = s, TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        this.MgS === l && (this.MgS = void 0);
                        o === this.fdM && t.Valid && this.EdM(t) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 坐下完成超时, 回滚重显角色"); this.GgS(); this.bgS(t))
                    }, SIT_DOWN_COMPLETE_TIMEOUT_MS));
                    this.MgS = l
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 自动坐下发起失败, 回滚重显角色");
                this.bgS(t), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能结束后缺少玩家组件, 无法发起坐下, 回滚重显角色");
            this.bgS(t), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
        }
    }
    wdM(e, i)
    {
        return !!(i.Valid && e.Valid && this.EdM(e)) && !0 === (i = i.GetComponent(31))?.IsSitDown && i.Chair === e
    }
    HgS(e, i, t, r)
    {
        t === this.fdM && this.SgS === r && this.wdM(e, i) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.OnSitDownComplete] 坐下落位完成, 落位收尾", ["ChairId", e.Id], ["ChairValid", e.Valid]); this.GgS(); i.GetComponent(31)?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.OnSitDownComplete"); this.YvS(e, i, t); this.OgS(!0, "PlayerFollowerChairHandler.OnSitDownComplete"); this.f0M(!0, "PlayerFollowerChairHandler.OnSitDownComplete"); this.WgS())
    }
    YvS(o, e, a)
    {
        var i = e?.GetComponent(225);
        const h = e?.GetComponent(31);
        if (e && i && h && (this.d0M !== e || this.m0M !== a || !this.WvS))
        {
            this.QvS();
            const s = i.ListenForTagAddOrRemove(30322312, (e, i) =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.StartListenSitDownLeave] 坐下.持续 tag 回调", ["TagId", e], ["TagExist", i], ["ChairValid", o.Valid]);
                var e = a !== this.fdM;
                t = this.WvS !== s;
                r = h.Chair !== o;
                e || t || !o.Valid || r || (this.ChangeChairPerformanceState(o, i ? 1 : 2), i && this.f0M(!0, "PlayerFollowerChairHandler.SitDownLeaveReSit"))
            });
            this.WvS = s;
            this.d0M = e;
            this.m0M = a;
            h.Chair === o && i.HasTag(30322312) && (this.ChangeChairPerformanceState(o, 1); this.f0M(!0, "PlayerFollowerChairHandler.SitDownLeaveRebind"))
        }
    }
    QvS()
    {
        var e = this.WvS;
        this.WvS = void 0;
        this.d0M = void 0;
        this.m0M = 0, e?.EndTask()
    }
    $gS(e, i)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.ShowChair] 显示椅子", ["ChairId", e.Id]);
        this.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !0, "PlayerFollowerChairHandler.SummonChair", !1);
        this.IsChairShown = !0;
        this.f0M(!0, "PlayerFollowerChairHandler.ShowChair"), TimerSystem_1.TimerSystem.Next(() =>
        {
            i === this.fdM && e.Valid && this.IsChairShown && this.EdM(e) && this.ChangeChairPerformanceState(e, 1)
        })
    }
    ChangeChairPerformanceState(e, i)
    {
        var t = e.GetComponent(1);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.ChangeChairPerformanceState] 切换椅子表现状态", ["ChairState", i]), (0, RegisterComponent_1.isComponentInstance)(t, 222) && (this.RdM(e); e = CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE[i], -1 === t.GetSceneInteractionLevelHandleId() ? (t.LoadSceneInteractionLevel(e, !1); this.$vS = i; this.CdM = i) : this.$vS !== i && (this.$vS = i; this.yLM = 0, t.SwitchToState(e, !0, !1)))
    }
    RdM(e)
    {
        this.pdM !== e && (this.TdM(); this.$vS = void 0; this.CdM = void 0, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSceneInteractionStateReached; this.MdM); this.pdM = e)
    }
    TdM()
    {
        this.MLM && (TimerSystem_1.TimerSystem.Remove(this.MLM); this.MLM = void 0);
        this.SLM = void 0;
        this.yLM = 0;
        this.pdM && (EventSystem_1.EventSystem.RemoveWithTarget(this.pdM, EventDefine_1.EEventName.OnSceneInteractionStateReached; this.MdM); this.pdM = void 0)
    }
    ELM()
    {
        this.SLM = this.$vS;
        this.MLM || (this.MLM = TimerSystem_1.TimerSystem.Next(() =>
        {
            this.MLM = void 0;
            this.ILM()
        }))
    }
    ILM()
    {
        var e;
        i = this.SLM;
        (this.SLM = void 0) !== i && i === this.$vS && (e = this.pdM?.GetComponent(1), (0, RegisterComponent_1.isComponentInstance)(e, 222)) && (-1 === (e = e.GetSceneInteractionLevelHandleId()) || this.CdM === i ? this.yLM = 0 : this.yLM >= CHAIR_CONVERGE_MAX_RETRY_COUNT ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[PlayerFollowerChairHandler.ExecuteChairConverge] 检测到状态反复切换疑似死循环, 中断本次切换;
            请排查椅子状态资产 IsForceSetState / TransitionMap 配置 ",["
            handle ",e],["
            reached ";
            this.CdM], ["targetPerformanceState", i], ["retryCount";
this.yLM]): (this.yLM++, SceneInteractionManager_1.SceneInteractionManager.Get().SwitchSceneInteractionToState(e, CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE[i], !0, !0, !1)))
}
SetChairPerformanceControlledExternally(e, i)
{
    e = e.GetComponent(150);
    e && e.SetPerformanceStateControlledExternally(i)
}
bgS(e)
{
    this.IdM();
    this.GgS();
    this.wgS();
    this.AgS();
    this.OgS(!0, "PlayerFollowerChairHandler.RollbackSummon");
    this.BgS(), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.RollbackSummon", !1);
    this.f0M(!1, "PlayerFollowerChairHandler.RollbackSummon");
    this.IsChairShown = !1
}
AgS()
{
    this.ygS?.Valid && this.ygS.EnableActor(this.vgS);
    this.vgS = 0;
    this.ygS = void 0
}
GgS()
{
    this.SgS?.EndTask();
    this.SgS = void 0;
    this.MgS && (TimerSystem_1.TimerSystem.Remove(this.MgS); this.MgS = void 0)
}
IdM()
{
    ++this.fdM;
    this.ydM = 0
}
GetChairConfig(e)
{
    return e.GetComponent(391)?.ChairConfig
}
qgS(e, i)
{
    var t, r;
    i = i.ReSummonBlockDistanceSquared;
    return !(i <= 0 || !this.IsChairShown || (t = e.GetComponent(1); r = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(1), !t) || !r) && Vector_1.Vector.DistSquared(t.ActorLocationProxy, r.ActorLocationProxy) <= i
}
FgS(e, i)
{
    e = this.CgS.Evaluate(e, i);
    if (e.Success)
    {
        var t = ChairPresentationNet_1.ChairPresentationNet.FindNearbyShownChair(this.ChairCreatureDataId, e.FinalLocation, i.MinDistanceToOtherChairSquared);
        if (!t) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子召唤距离过近", ["MinDistanceToOtherChair", Math.sqrt(i.MinDistanceToOtherChairSquared)], ["NearbyPlayerId", t.PlayerId], ["NearbyChairCreatureDataId", t.ChairCreatureDataId])
    }
    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤选点失败: " + e.FailReason);
    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
}
NgS(e, i)
{
    e.GetComponent(1)?.SetActorLocationAndRotation(i.FinalLocation.ToUeVector(), Rotator_1.Rotator.Create(0, i.Yaw, 0).ToUeRotator(), "ChairSummonRelocate")
}
f0M(e, i)
{
    !this.IsLocalOwner() || this.OwnerPlayerId <= 0 || this.ChairCreatureDataId <= 0 || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 上报椅子表现", ["IsShow", e], ["Reason", i]), e ? (i = (ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity)?.GetComponent(1)) && ChairPresentationNet_1.ChairPresentationNet.SendChairPresentationPush(this.ChairCreatureDataId, e, i.ActorLocationProxy, i.ActorRotationProxy) : ChairPresentationNet_1.ChairPresentationNet.SendChairPresentationPush(this.ChairCreatureDataId, !1))
}
KRM()
{
    var e, i;
    !this.WvS || this.ChairCreatureDataId <= 0 || (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity; i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity, e?.Valid && i?.Valid && this.YvS(e, i; this.fdM))
}
UgS(e)
{
    this.IdM();
    this.GgS();
    this.wgS();
    this.QvS();
    this.AgS();
    this.OgS(!0, "PlayerFollowerChairHandler.HideChair: " + e);
    this.BgS();
    this.kgS();
    var i = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity;
    i && (this.ChangeChairPerformanceState(i, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i, !1, e, !1));
    this.f0M(!1, e);
    this.IsChairShown = !1
}
jgS(e)
{
    this.Srn && e?.Valid && e.Actor.CharRenderingComponent?.AddMaterialControllerDataGroup(this.Srn)
}
OgS(e, i)
{
    var t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent;
    t && t.IsFollowing !== e && (t.IsFollowing = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] SetCameraFollowing", ["Follow", e], ["Reason", i])
}
WgS()
{
    this.QRM()
}
kgS()
{
    this.XRM()
}
QRM()
{
    var e, i;
    this.WRM || (i = (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ChairCreatureDataId)?.Entity) ? this.GetChairConfig(e) : void 0, e && i && (this.WRM = ChairMonitor_1.ChairMonitor.Create(e, i, this; this.fdM)))
}
XRM()
{
    this.WRM?.Dispose();
    this.WRM = void 0;
    this.vLM = !1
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
