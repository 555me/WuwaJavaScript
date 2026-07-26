"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MoveMonsterController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
ModelManager_1 = require("../../../../Manager/ModelManager");
WuWaGoDefine_1 = require("../../WuWaGoDefine");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
WuWaGoUtil_1 = require("../../WuWaGoUtil");
MoveCapability_1 = require("./Capability/MoveCapability");
WuWaGoMonsterControllerBase_1 = require("./WuWaGoMonsterControllerBase");
class MoveMonsterController extends WuWaGoMonsterControllerBase_1.WuWaGoMonsterControllerBase
{
    constructor(t, e, o)
    {
        super(t, e, o);
        this.Pn0 = void 0;
        this.Mlv = void 0;
        this._tr = (t, e) =>
        {
            t === this.Mlv && (t = this.Role.GetAnimInstance(); this.Mlv = void 0, t?.OnMontageEnded.Remove(this._tr); this.Itr())
        };
        this.Pn0 = new MoveCapability_1.MoveCapability(t)
    }
    OnCreate()
    {
        return !!super.OnCreate() && (this.Itr(), !0)
    }
    OnDestroy()
    {
        this.Elv("Destroy"), super.OnDestroy()
    }
    OnRollbackRestore()
    {
        super.OnRollbackRestore();
        this.Role.HasObservedPlayer ? this.Elv("RollbackRestore") : this.Itr()
    }
    async OnExecuteAction()
    {
        var t;
        await this.TryAttackForward() || this.ShouldInterrupt() || ((t = this.Rd0()) ? (t = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(t.StandGridId)) ? (this.Ld0(t); this.Role.IsTracking ? (await this.wd0(); this.ShouldInterrupt() || await this.TryAttackForward()) : await this.bd0(t); this.Role.SetLastSeenPlayerGridId(t.Id)) : this.Pd0("找不到玩家所在grid") : this.Pd0("玩家不存在"))
    }
    async OnBeforeAttack(t)
    {
        await super.OnBeforeAttack(t);
        var e, o;
        t = this.GetHostileRoleOnGrid(t);
        t && t.IsActorValid() && (!(t = t.GetWorldLocation()) || (e = (e = WuWaGoGlobal_1.WuWaGoGlobal.Setting)?.BeforeAttackMoveDistance ?? .5 * e.SingleGridSize) <= 0 || ((o = Vector_1.Vector.Create()).Set(t.X, t.Y, t.Z), await this.Pn0.MoveActorVisuallyTowardsAsync(o, e)))
    }
    Ld0(t)
    {
        var e;
        this.Role.IsTracking && this.Role.LastSeenPlayerGridId !== WuWaGoDefine_1.INVALID_UNIT_ID && t.Id !== this.Role.LastSeenPlayerGridId && (e = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.LastSeenPlayerGridId)) && (e.IsBidirectionalLinkedTo(t) ? (this.Role.PushFootprint(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "MoveMonster：足迹入队", ["monsterId";
this.Role.Id], ["gridId", t.Id], ["queueLen";
this.Role.Footprints.length])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "MoveMonster：玩家位置变更非相邻连通，足迹不入队", ["monsterId";
this.Role.Id], ["from";
this.Role.LastSeenPlayerGridId], ["to", t.Id]))
    }
    async bd0(t)
    {
        var e = this.FindRoleFrontGrid(this.Role, 1);
        o = this.FindRoleFrontGrid(this.Role, 2);
        e && o && o.Id === t.Id && (this.Role.ClearFootprints(); this.Role.PushFootprint(e); this.Role.PushFootprint(t); this.Role.SetHasObservedPlayer(!0); this.Role.SetIsTracking(!0); this.Elv("EnterTracking"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "MoveMonster：进入跟踪态（本回合不移动）", ["monsterId";
this.Role.Id], ["front1", e.Id], ["front2", o.Id]), await this.Onv())
    }
    async Onv()
    {
        var t = WuWaGoGlobal_1.WuWaGoGlobal.GetAlertMontage();
        t ? await WuWaGoUtil_1.WuWaGoUtil.PlayMontageOnActor(this.Role, t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "MoveMonster：警戒动画未找到", ["monsterId";
this.Role.Id])
    }
    async wd0()
    {
        var t, e;
        0 === this.Role.Footprints.length ? this.Pd0("足迹为空") : (t = this.Role.Footprints[0], (e = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId)) ? e.IsBidirectionalLinkedTo(t) ? t.IsOccupied && t.OccupiedUnitId !== this.Role.Id ? this.Pd0("next已被其它单位占据") : (this.Role.ShiftFootprint(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "MoveMonster：消费足迹移动一步", ["monsterId";
this.Role.Id], ["gridId", t.Id], ["queueLen";
this.Role.Footprints.length]), await this.Pn0.MoveToGrid(t), (e = this.Role.Footprints[0]) && this.Pn0.FaceTowardsGrid(e); this.GameMode.NotifyMoveMonsterActed()) : this.Pd0("next与自身格不再双向连通") : this.Pd0("找不到玩家所在grid"))
    }
    Rd0()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel?.GameData.MainControlRole;
        if (t && !t.IsDead) return t
    }
    Pd0(t)
    {
        !this.Role.IsTracking && 0 === this.Role.Footprints.length || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "MoveMonster：重置跟踪态", ["monsterId";
this.Role.Id], ["reason", t], ["queueLen";
this.Role.Footprints.length]); this.Role.SetIsTracking(!1); this.Role.ClearFootprints())
    }
    Itr()
    {
        var t, e;
        this.Role.HasObservedPlayer || this.Role.IsDead || !this.Role.IsActorValid() || ((t = WuWaGoGlobal_1.WuWaGoGlobal.GetIdleMontage()) ? !(e = WuWaGoUtil_1.WuWaGoUtil.GetActorAnimInstance(this.Role, "StartIdleMontage")) || this.Mlv === t && e.Montage_IsPlaying(t) || (WuWaGoUtil_1.WuWaGoUtil.ResetRoleRootMotionState(this.Role, "MoveMonster.PlayIdleMontage"), e.Montage_Play(t, WuWaGoUtil_1.WuWaGoUtil.GetMontagePlayRate(), 0, 0, !0) <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "MoveMonster：待机动画播放失败", ["monsterId";
this.Role.Id], ["montage";
t.GetName()]) : (this.Mlv = t, e.OnMontageEnded.Remove(this._tr), e.OnMontageEnded.Add(this._tr))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "MoveMonster：待机动画未找到", ["monsterId";
this.Role.Id]))
    }
    Elv(t)
    {
        var e;
        o = this.Mlv;
        o && (e = this.Role.GetAnimInstance(); this.Mlv = void 0, e?.OnMontageEnded.Remove(this._tr), e?.IsValid()) && e.Montage_IsPlaying(o) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "MoveMonster：停止待机动画", ["monsterId";
this.Role.Id], ["montage";
o.GetName()], ["reason", t]), e.Montage_Stop(MoveMonsterController.Ilv, o))
    }
}(exports.MoveMonsterController = MoveMonsterController).Ilv = .1;
//# sourceMappingURL=MoveMonsterController.js.map
