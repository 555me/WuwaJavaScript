"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoveMonsterController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    WuWaGoDefine_1 = require("../../WuWaGoDefine"),
    WuWaGoGlobal_1 = require("../../WuWaGoGlobal"),
    WuWaGoUtil_1 = require("../../WuWaGoUtil"),
    MoveCapability_1 = require("./Capability/MoveCapability"),
    WuWaGoMonsterControllerBase_1 = require("./WuWaGoMonsterControllerBase");
class MoveMonsterController extends WuWaGoMonsterControllerBase_1.WuWaGoMonsterControllerBase {
    constructor(t, e, i) {
        super(t, e, i), this.En0 = void 0, this.En0 = new MoveCapability_1.MoveCapability(t)
    }
    async OnExecuteAction() {
        var t;
        await this.TryAttackForward() || this.ShouldInterrupt() || ((t = this.vd0()) ? (t = ModelManager_1
                .ModelManager.WuWaGoModel?.GetGridById(t.StandGridId)) ? (this.yd0(t), this.Role
                .IsTracking ? (await this.Sd0(), this.ShouldInterrupt() || await this.TryAttackForward()) :
                await this.Md0(t), this.Role.SetLastSeenPlayerGridId(t.Id)) : this.Ed0("找不到玩家所在grid") : this
            .Ed0("玩家不存在"))
    }
    yd0(t) {
        var e;
        this.Role.IsTracking && this.Role.LastSeenPlayerGridId !== WuWaGoDefine_1.INVALID_UNIT_ID && t.Id !==
            this.Role.LastSeenPlayerGridId && (e = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this
                .Role.LastSeenPlayerGridId)) && (e.IsBidirectionalLinkedTo(t) ? (this.Role.PushFootprint(t),
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "MoveMonster：足迹入队", ["monsterId",
                        this.Role.Id
                    ], ["gridId", t.Id], ["queueLen", this.Role.Footprints.length])) : Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("WuWaGo", 18, "MoveMonster：玩家位置变更非相邻连通，足迹不入队", ["monsterId", this.Role.Id], [
                    "from", this.Role.LastSeenPlayerGridId
                ], ["to", t.Id]))
    }
    async Md0(t) {
        var e = this.FindRoleFrontGrid(this.Role, 1),
            i = this.FindRoleFrontGrid(this.Role, 2);
        e && i && i.Id === t.Id && (this.Role.ClearFootprints(), this.Role.PushFootprint(e), this.Role
            .PushFootprint(t), this.Role.SetIsTracking(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "WuWaGo", 18, "MoveMonster：进入跟踪态（本回合不移动）", ["monsterId", this.Role.Id], ["front1", e.Id], [
                    "front2", i.Id
                ]), await this.Xov())
    }
    async Xov() {
        var t = WuWaGoGlobal_1.WuWaGoGlobal.GetAlertMontage();
        t ? await WuWaGoUtil_1.WuWaGoUtil.PlayMontageOnActor(this.Role, t) : Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("WuWaGo", 18, "MoveMonster：警戒动画未找到", ["monsterId", this.Role.Id])
    }
    async Sd0() {
        var t, e;
        0 === this.Role.Footprints.length ? this.Ed0("足迹为空") : (t = this.Role.Footprints[0], (e = ModelManager_1
                .ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId)) ? e.IsBidirectionalLinkedTo(
                t) ? t.IsOccupied && t.OccupiedUnitId !== this.Role.Id ? this.Ed0("next已被其它单位占据") : (this
                .Role.ShiftFootprint(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18,
                    "MoveMonster：消费足迹移动一步", ["monsterId", this.Role.Id], ["gridId", t.Id], ["queueLen", this
                        .Role.Footprints.length
                    ]), await this.En0.MoveToGrid(t), (e = this.Role.Footprints[0]) && this.En0
                .FaceTowardsGrid(e), this.GameMode.NotifyMoveMonsterActed()) : this.Ed0("next与自身格不再双向连通") :
            this.Ed0("找不到玩家所在grid"))
    }
    vd0() {
        var t = ModelManager_1.ModelManager.WuWaGoModel?.GameData.MainControlRole;
        if (t && !t.IsDead) return t
    }
    Ed0(t) {
        !this.Role.IsTracking && 0 === this.Role.Footprints.length || (Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("WuWaGo", 18, "MoveMonster：重置跟踪态", ["monsterId", this.Role.Id], ["reason", t], [
                "queueLen", this.Role.Footprints.length
            ]), this.Role.SetIsTracking(!1), this.Role.ClearFootprints())
    }
}
exports.MoveMonsterController = MoveMonsterController;
//# sourceMappingURL=MoveMonsterController.js.map
