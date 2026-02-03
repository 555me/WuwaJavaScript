"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritActionManager = void 0;
const EntitiyRunAction_1 = require("../../../Common/GameplayAction/ActionImplement/EntitiyRunAction"),
    EntityJumpFixTimeAction_1 = require("../../../Common/GameplayAction/ActionImplement/EntityJumpFixTimeAction"),
    NpcPlayMontageAction_1 = require("../../../Common/GameplayAction/ActionImplement/NpcPlayMontageAction"),
    NpcStopMontageAction_1 = require("../../../Common/GameplayAction/ActionImplement/NpcStopMontageAction"),
    WaitAction_1 = require("../../../Common/GameplayAction/ActionImplement/WaitAction"),
    GameplayActionGroup_1 = require("../../../Common/GameplayAction/GameplayActionGroup"),
    GameplayActionManager_1 = require("../../../Common/GameplayAction/GameplayActionManager"),
    SunSpiritActionTicker_1 = require("./SunSpiritActionTicker");
class SunSpiritActionManager extends GameplayActionManager_1.GameplayActionManager {
    constructor() {
        super(...arguments), this.H4f = void 0, this.j4f = void 0, this.$4f = void 0, this.W4f = void 0, this.Q4f = 0, this.fMg = void 0, this.gMg = void 0, this.CMg = void 0
    }
    InitByConfig(i) {
        this.H4f = i.跳跃蒙太奇, this.j4f = {
            RotateSpeed: i.跳跃旋转速度,
            JumpTime: i.跳跃时间,
            MoveBaseHeightOffset: i.跳跃高度偏移基准,
            MaxRiseHeightEdge: Math.abs(i.跳跃上升偏移曲线高度范围),
            MaxFallHeightEdge: Math.abs(i.跳跃下降偏移曲线高度范围),
            MoveRiseCurve: i.跳跃上升偏移曲线,
            MoveFallCurve: i.跳跃下降偏移曲线
        }, this.$4f = i.奔跑蒙太奇, this.W4f = {
            RotateSpeed: i.奔跑旋转速度,
            MoveSpeed: i.奔跑移动速度
        }, this.Q4f = i.奔跑结束停顿时间, this.fMg = i.寻路失败蒙太奇, this.gMg = i.到达终点蒙太奇, this.CMg = i.终点待机蒙太奇, this.Init(new SunSpiritActionTicker_1.SunSpiritActionTicker)
    }
    Clear() {
        super.Clear(), this.H4f = void 0, this.j4f = void 0, this.$4f = void 0, this.W4f = void 0, this.fMg = void 0, this.gMg = void 0, this.CMg = void 0
    }
    ExecuteSunSpiritMove(i, t) {
        if (i.length <= 0) t();
        else {
            var e = [];
            for (const o of i)
                for (const n of this.pMg(o)) e.push(n);
            this.ExecuteActionGroups(e, t)
        }
    }
    ExecuteSunSpiritFail(i, t) {
        var e = [],
            o = new GameplayActionGroup_1.GameplayActionGroup,
            n = new NpcPlayMontageAction_1.NpcPlayMontageAction;
        n.Init(i, this.fMg, !1), o.PushAction(n), e.push(o), this.ExecuteActionGroups(e, t)
    }
    ExecuteSunSpiritStopEndMontage(i) {
        var t = [],
            e = new GameplayActionGroup_1.GameplayActionGroup,
            o = new NpcStopMontageAction_1.NpcStopMontageAction;
        o.Init(i, this.CMg), e.PushAction(o), t.push(e), this.ExecuteActionGroups(t)
    }
    pMg(i) {
        var t, e, o, n = i.MoveTarget,
            a = i.PerformType,
            c = [];
        return 1 === a ? (e = new GameplayActionGroup_1.GameplayActionGroup, (o = new EntitiyRunAction_1.EntityRunAction).Init(n, this.W4f, i.TargetLocation, i.TargetRotator), e.PushAction(o), (o = new NpcPlayMontageAction_1.NpcPlayMontageAction).Init(n, this.$4f, !0), e.PushAction(o), c.push(e), 0 < (o = this.Q4f) && (e = new GameplayActionGroup_1.GameplayActionGroup, (t = new WaitAction_1.WaitAction).Init(o), e.PushAction(t), c.push(e))) : 0 === a && (o = new GameplayActionGroup_1.GameplayActionGroup, (t = new EntityJumpFixTimeAction_1.EntityJumpFixTimeAction).Init(n, this.j4f, i.TargetLocation, i.TargetRotator), o.PushAction(t), (e = new NpcPlayMontageAction_1.NpcPlayMontageAction).Init(n, this.H4f, !1), o.PushAction(e), c.push(o)), i.SuccessPerform && (a = new GameplayActionGroup_1.GameplayActionGroup, (t = new NpcPlayMontageAction_1.NpcPlayMontageAction).Init(n, this.gMg, !1), a.PushAction(t), c.push(a), e = new GameplayActionGroup_1.GameplayActionGroup, (o = new NpcPlayMontageAction_1.NpcPlayMontageAction).Init(n, this.CMg, !0, !1), e.PushAction(o), c.push(e)), c
    }
}
exports.SunSpiritActionManager = SunSpiritActionManager;
//# sourceMappingURL=SunSpiritActionManager.js.map