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
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
SceneTeamDefine_1 = require("../../../../../../Module/SceneTeam/SceneTeamDefine");
ScrollingTipsController_1 = require("../../../../../../Module/ScrollingTips/ScrollingTipsController");
SceneInteractionManager_1 = require("../../../../../../Render/Scene/Interaction/SceneInteractionManager");
EffectUtil_1 = require("../../../../../../Utils/EffectUtil");
ResponsibilityChain_1 = require("../../../../../../Utils/ResponsibilityChain/ResponsibilityChain");
WaitEntityTask_1 = require("../../../../../../World/Define/WaitEntityTask");
ChairSummonEvaluator_1 = require("./ChairSummonEvaluator");
IFollow_1 = require("./IFollow");
WAIT_REASON = "PlayerFollowerChairHandler.AddFollower";
CHAIR_MONITOR_INTERVAL_MS = 500;
SUMMON_FAIL_TIP_TEXT_ID = "Flying_Tip_002";
CHAIR_SIT_DOWN_TYPE = 1;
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
        this.ggS = 0;
        this.qtg = new Map;
        this.Vjm = void 0;
        this.fgS = void 0;
        this.fdM = 0;
        this.CgS = new ChairSummonEvaluator_1.ChairSummonEvaluator;
        this.pgS = !1;
        this.$vS = void 0;
        this.CdM = void 0;
        this.pdM = void 0;
        this.vdM = 0;
        this.Srn = void 0;
        this.vgS = 0;
        this.ygS = void 0;
        this.SgS = void 0;
        this.WvS = void 0;
        this.MgS = void 0;
        this.EgS = !1;
        this.IgS = void 0;
        this.TgS = void 0;
        this.ydM = 0;
        this.SdM = void 0;
        this.M6c = (e, t, i) =>
        {
            var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
            r && r === e && !i && this.RgS("PlayerFollowerChairHandler.GravityChanged")
        };
        this.ddu = e =>
        {
            "LevelD" !== e.PlotLevel && this.RgS("PlayerFollowerChairHandler.EnterPlot")
        };
        this.MdM = (e, t) =>
        {
            var i = this.pdM?.GetComponent(1);
            if ((0, RegisterComponent_1.isComponentInstance)(i, 222) && i.GetSceneInteractionLevelHandleId() === e)
            {
                i = SCENE_STATE_TO_CHAIR_PERFORMANCE_STATE[t];
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.OnChairStateReached] 椅子状态机到达目标态", ["handle", e], ["sceneState", t], ["realPerformanceState", i]), void 0 !== i && (this.CdM = i, void 0 !== this.$vS) && i !== this.$vS)
                    if (this.vdM >= CHAIR_CONVERGE_MAX_RECURSION_DEPTH) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[PlayerFollowerChairHandler.OnChairStateReached] 检测到状态收敛疑似死循环, 中断本次收敛;
                        请排查椅子状态资产 IsForceSetState / TransitionMap 配置 ",["
                        handle ",e],["
                        sceneState ",t],["
                        reached ",i],["
                        targetPerformanceState ";
                        this.$vS], ["recursionDepth";
this.vdM]);
            else
            {
                this.vdM++;
                try
                {
                    SceneInteractionManager_1.SceneInteractionManager.Get().SwitchSceneInteractionToState(e, CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE[this.$vS], !0, !0, !1)
                }
                finally
                {
                    this.vdM--
                }
            }
        }
    }, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AnyCharGravityDirectChanged; this.M6c), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart; this.ddu);
    var e = EffectUtil_1.EffectUtil.GetEffectPath(SceneTeamDefine_1.GO_BATTLE_MATERIAL);
    ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PD_CharacterControllerDataGroup_C; e =>
    {
        e && (this.Srn = e)
    })
}
DgS()
{
    var e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(196);
    return !!e && !e.IsStandardGravity
}
RgS(e)
{
    this.ggS <= 0 || this.UgS(e)
}
HasFollower(e)
{
    return this.ggS === e
}
GetChairCreatureDataId()
{
    return this.ggS
}
EdM(e)
{
    var t;
    return !(this.ggS <= 0) && void 0 !== (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ggS)?.Entity) && t === e
}
IsSummonedChairSitDownNotSettled(e)
{
    return !!this.EdM(e) && 1 !== this.CdM
}
IsSummonedChairManualSitBlocked(e)
{
    return !!this.EdM(e) && this.pgS && 2 !== this.CdM
}
AddFollowerReceiver()
{
    return {
        ReceiveExecute: t =>
        {
            var e;
            this.ggS === t.CreatureDataId || this.qtg.has(t.CreatureDataId) || (e = WaitEntityTask_1.WaitEntityTask.Create(WAIT_REASON, t.CreatureDataId; e =>
            {
                this.qtg.delete(t.CreatureDataId), e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(t.CreatureDataId)?.Entity) && !0 === e.GetComponent(391)?.IsChair && (0 < this.ggS && this.ggS !== t.CreatureDataId && this.xgS(); this.ggS = t.CreatureDataId; this.KvS(e, !0); this.KgS(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.InitHide", !1))
            }, IFollow_1.WAIT_FOLLOWER_TIME, !1, !0)) && this.qtg.set(t.CreatureDataId, e)
        }
    }
}
RemoveFollowerReceiver()
{
    return {
        ReceiveExecute: e =>
        {
            this.ggS === e && (this.IdM(); this.GgS(); this.wgS(); this.QvS(); this.AgS(); this.OgS(!0, "PlayerFollowerChairHandler.RemoveFollower"); this.BgS(); this.kgS(), (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity) && (this.KgS(t, 0); this.KvS(t, !1)); this.TdM(); this.pgS = !1; this.ggS = 0; this.$vS = void 0; this.CdM = void 0);
            var t = this.qtg.get(e);
            t && (t.Cancel(); this.qtg.delete(e))
        }
    }
}
BgS()
{
    var e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(31);
    e?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.ExitSitDown"), e?.IsSitDown && e.Chair && this.EdM(e.Chair) && e.PreLeaveSitDownAction("PlayerFollowerChairHandler.RemoveFollower")
}
xgS()
{
    var e;
    this.ggS <= 0 || (this.IdM(); this.GgS(); this.wgS(); this.QvS(); this.AgS(); this.OgS(!0, "PlayerFollowerChairHandler.CleanupCurrentChair"); this.BgS(); this.kgS(), (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ggS)?.Entity) && (this.KgS(e, 0); this.KvS(e, !1), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.ReplaceHide", !1)); this.TdM(); this.pgS = !1; this.ggS = 0; this.$vS = void 0; this.CdM = void 0)
}
OnClear()
{
    EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AnyCharGravityDirectChanged; this.M6c), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart; this.ddu);
    this.IdM();
    this.GgS();
    this.wgS();
    this.QvS();
    this.AgS(), ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(31)?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.OnClear");
    this.BgS();
    this.OgS(!0, "PlayerFollowerChairHandler.OnClear");
    this.kgS();
    this.CgS.StopDebugDraw();
    this.ggS = 0;
    this.pgS = !1;
    this.$vS = void 0;
    this.CdM = void 0;
    this.TdM();
    this.qtg.forEach(e =>
    {
        e.Cancel()
    });
    this.qtg.clear()
}
SummonChair()
{
    var e, t, i, r, o;
    ChairSummonEvaluator_1.ChairSummonEvaluator.DebugDraw || this.CgS.StopDebugDraw();
    this.DgS() ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 当前处于非常规重力, 禁止召唤椅子"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)) : this.ggS <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体尚未就绪, 无法召唤") : (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ggS)?.Entity) ? (t = this.XvS(e)) ? t.IsLoaded ? this.qgS(e, t) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 范围内已存在椅子, 本次召唤直接失败"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)) : (t = this.FgS(e, t)) && (this.pgS && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子已召唤, 先立刻隐藏再重新召唤"); this.UgS("PlayerFollowerChairHandler.ReSummonHide")); this.IdM(); this.GgS(); this.wgS(); this.QvS(); this.AgS(); r = (i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(3), i && r ? (o = ++this.fdM; this.ygS = r; this.vgS = r.DisableActor("PlayerFollowerChairHandler.SummonChairHideRole"); this.NgS(e, t); this.IgS = e; this.TgS = i; this.ydM = o; this.VgS(i, o)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 缺少玩家组件, 无法召唤自动坐下"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子配置尚未加载完成, 跳过本次召唤") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 椅子实体缺少配置组件或类型非椅子, 无法召唤") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤时找不到椅子实体", ["CreatureDataId";
this.ggS])
}
VgS(e, i)
{
    this.EgS || (this.SdM = (e, t) =>
    {
        this.LgS(e, t, i)
    }, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSkillEnd; this.SdM); this.EgS = !0)
}
wgS()
{
    this.EgS && (this.TgS?.Valid && this.SdM && EventSystem_1.EventSystem.RemoveWithTarget(this.TgS, EventDefine_1.EEventName.OnSkillEnd; this.SdM); this.EgS = !1; this.SdM = void 0; this.IgS = void 0; this.TgS = void 0; this.ydM = 0)
}
LgS(e, t, i)
{
    var r, o, a;
    t === SUMMON_CHAIR_SKILL_ID && i === this.fdM && i === this.ydM && (t = this.TgS; r = this.IgS; this.wgS(); o = !0 === r?.Valid && this.EdM(r), t?.Valid && r?.Valid && o ? void 0 !== (a = t.GetComponent(45)?.GetSkill(SUMMON_CHAIR_SKILL_ID)?.EndSkillInfo?.Reason) && a !== Protocol_1.Aki.Protocol.rR_.Proto_EEndSkillReason_Default ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能被打断, 放弃坐下并回滚重显角色", ["EndReason", a]); this.bgS(r)) : this.PgS(r, t, i) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能结束时玩家或椅子实体已失效或椅子已不归当前事务, 放弃坐下并回滚"), r?.Valid && o ? this.bgS(r) : (this.IdM(); this.AgS())))
}
PgS(i, r, o)
{
    if (o === this.fdM)
    {
        var e = r.GetComponent(3);
        t = r.GetComponent(31);
        a = r.GetComponent(225);
        if (e && t && a)
        {
            var l = t.EnterSitDownAction(i, CHAIR_SIT_DOWN_TYPE);
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill] 召唤技能结束, 发起自动坐下", ["ChairId", i.Id], ["chairActive", i.Active], ["sitSuccess", l]), l)
            {
                t.ApplySummonSitDownLock("PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill");
                this.OgS(!1, "PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill"), e.Valid && (e.EnableActor(this.vgS); this.jgS(e));
                this.vgS = 0;
                this.ygS = void 0;
                this.$gS(i, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.EnterSitDownAfterSummonSkill] 已注册坐下.持续 tag 监听, 等待服务器下发", ["ChairId", i.Id], ["TimeoutMs", SIT_DOWN_COMPLETE_TIMEOUT_MS]);
                const s = a.ListenForTagAddOrRemove(30322312, (e, t) =>
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 坐下.持续 tag 变更回调", ["tagId", e], ["tagExist", t]);
                    o === this.fdM && this.SgS === s && t && this.wdM(i, r) && this.HgS(i, r, o, s)
                });
                h = (this.SgS = s, TimerSystem_1.TimerSystem.Delay(() =>
                {
                    this.MgS === h && (this.MgS = void 0);
                    o === this.fdM && i.Valid && this.EdM(i) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 坐下完成超时, 回滚重显角色"); this.GgS(); this.bgS(i))
                }, SIT_DOWN_COMPLETE_TIMEOUT_MS));
                this.MgS = h
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 自动坐下发起失败, 回滚重显角色");
            this.bgS(i), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤技能结束后缺少玩家组件, 无法发起坐下, 回滚重显角色");
        this.bgS(i), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
    }
}
wdM(e, t)
{
    return !!(t.Valid && e.Valid && this.EdM(e)) && !0 === (t = t.GetComponent(31))?.IsSitDown && t.Chair === e
}
HgS(e, t, i, r)
{
    i === this.fdM && this.SgS === r && this.wdM(e, t) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.OnSitDownComplete] 坐下落位完成, 落位收尾", ["ChairId", e.Id], ["chairValid", e.Valid]); this.GgS(); t.GetComponent(31)?.ReleaseSummonSitDownLock("PlayerFollowerChairHandler.OnSitDownComplete"); this.YvS(e, t, i); this.OgS(!0, "PlayerFollowerChairHandler.OnSitDownComplete"); this.WgS(i))
}
YvS(i, e, r)
{
    this.QvS();
    var t = e?.GetComponent(225);
    const o = e?.GetComponent(31);
    if (t && o)
    {
        const a = t.ListenForTagAddOrRemove(30322312, (e, t) =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.StartListenSitDownLeave] 坐下.持续 tag 回调", ["tagId", e], ["tagExist", t], ["chairValid", i.Valid]);
            r === this.fdM && this.WvS === a && i.Valid && o.Chair === i && this.KgS(i, t ? 1 : 2)
        });
        this.WvS = a
    }
}
QvS()
{
    this.WvS?.EndTask();
    this.WvS = void 0
}
$gS(e, t)
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.ShowChair] 显示椅子", ["ChairId", e.Id]);
    this.KgS(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !0, "PlayerFollowerChairHandler.SummonChair", !1);
    this.pgS = !0, TimerSystem_1.TimerSystem.Next(() =>
    {
        t === this.fdM && e.Valid && this.pgS && this.EdM(e) && this.KgS(e, 1)
    })
}
KgS(e, t)
{
    var i = e.GetComponent(1);
    Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.ChangeChairPerformanceState] 切换椅子表现状态", ["chairState", t]), (0, RegisterComponent_1.isComponentInstance)(i, 222) && (this.RdM(e); e = CHAIR_PERFORMANCE_STATE_TO_SCENE_STATE[t], -1 === i.GetSceneInteractionLevelHandleId() ? (i.LoadSceneInteractionLevel(e, !1); this.$vS = t; this.CdM = t) : this.$vS !== t && (this.$vS = t, i.SwitchToState(e, !0, !1)))
}
RdM(e)
{
    this.pdM !== e && (this.TdM(), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSceneInteractionStateReached; this.MdM); this.pdM = e)
}
TdM()
{
    this.pdM && (EventSystem_1.EventSystem.RemoveWithTarget(this.pdM, EventDefine_1.EEventName.OnSceneInteractionStateReached; this.MdM); this.pdM = void 0)
}
KvS(e, t)
{
    e = e.GetComponent(150);
    e && e.SetPerformanceStateControlledExternally(t)
}
bgS(e)
{
    this.IdM();
    this.GgS();
    this.wgS();
    this.AgS();
    this.OgS(!0, "PlayerFollowerChairHandler.RollbackSummon");
    this.BgS(), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.RollbackSummon", !1);
    this.pgS = !1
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
XvS(e)
{
    return e.GetComponent(391)?.ChairConfig
}
qgS(e, t)
{
    var i, r;
    t = t.SummonBlockRangeSquared;
    return !(t <= 0 || !this.pgS || (i = e.GetComponent(1); r = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(1), !i) || !r) && Vector_1.Vector.DistSquared(i.ActorLocationProxy, r.ActorLocationProxy) <= t
}
FgS(e, t)
{
    e = this.CgS.Evaluate(e, t);
    if (ChairSummonEvaluator_1.ChairSummonEvaluator.DebugDraw && this.CgS.ApplyDebugResult(e), e.Success) return e;
    Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler] 召唤选点失败: " + e.FailReason), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(SUMMON_FAIL_TIP_TEXT_ID)
}
NgS(e, t)
{
    e.GetComponent(1)?.SetActorLocationAndRotation(t.FinalLocation.ToUeVector(), Rotator_1.Rotator.Create(0, t.Yaw, 0).ToUeRotator(), "ChairSummonRelocate")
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
    var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ggS)?.Entity;
    t && (this.KgS(t, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !1, e, !1));
    this.pgS = !1
}
jgS(e)
{
    this.Srn && e?.Valid && e.Actor.CharRenderingComponent?.AddMaterialControllerDataGroup(this.Srn)
}
OgS(e, t)
{
    var i = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent;
    i && i.IsFollowing !== e && (i.IsFollowing = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] SetCameraFollowing", ["follow", e], ["reason", t])
}
WgS(e)
{
    this.QgS();
    this.fgS && this.fgS.Valid() || (this.fgS = TimerSystem_1.TimerSystem.Forever(() =>
    {
        e === this.fdM && this.Yqr(e)
    }, CHAIR_MONITOR_INTERVAL_MS))
}
kgS()
{
    this.QgS();
    this.fgS && (TimerSystem_1.TimerSystem.Remove(this.fgS); this.fgS = void 0)
}
QgS()
{
    this.Vjm && (TimerSystem_1.TimerSystem.Remove(this.Vjm); this.Vjm = void 0)
}
Yqr(e)
{
    if (e === this.fdM)
    {
        const a = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.ggS)?.Entity;
        var t = a?.GetComponent(1);
        i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        r = i?.GetComponent(1);
        if (t && r)
        {
            var o = this.XvS(a);
            if (o)
            {
                const l = Vector_1.Vector.DistSquared(t.ActorLocationProxy, r.ActorLocationProxy);
                t = l <= o.HideDistanceSquared;
                r = i?.GetComponent(31);
                i = !0 === r?.IsSitDown && r.Chair === a;
                if (t || i) this.QgS();
                else if (!this.Vjm)
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 离开范围, 启动隐藏计时", ["Distance", Math.sqrt(l)]);
                    const s = TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        this.Vjm === s && (this.Vjm = void 0);
                        e === this.fdM && a.Valid && this.pgS && this.EdM(a) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler] 离开范围计时结束, 隐藏椅子", ["Distance", Math.sqrt(l)]); this.UgS("PlayerFollowerChairHandler.AutoHide"))
                    }, o.HideDelayMs);
                    this.Vjm = s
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
        return new PlayerFollowerChairHandler
    }
}
exports.PlayerFollowerChairHandlerFactory = PlayerFollowerChairHandlerFactory;
exports.playerFollowerChairHandlerFactory = new PlayerFollowerChairHandlerFactory;
//# sourceMappingURL=PlayerFollowerChairHandler.js.map
