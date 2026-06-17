"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossBuffNumItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    BattleVisibleChildView_1 = require("./BattleChildView/BattleVisibleChildView");
class BossBuffNumItem extends BattleVisibleChildView_1.BattleVisibleChildView {
    constructor() {
        super(...arguments), this.Ast = void 0, this.bst = void 0, this.FX0 = 0, this.sK0 = -1, this.GTr = 0,
            this.aK0 = void 0, this.$pt = void 0, this.NX0 = void 0, this.VX0 = void 0, this.HX0 = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        this.InitChildType(11), this.Ast = this.GetText(0), this.$pt = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.bst = void 0, this.VX0 = void 0, this.HX0 = void 0, this.$pt?.Clear(), this.$pt = void 0, super
            .OnBeforeDestroy()
    }
    Reset() {
        this.bst = void 0, this.FX0 = 0, this.sK0 = -1, this.GTr = 0, this.aK0 = void 0, this.VX0 = void 0, this
            .HX0 = void 0, this.$pt?.Clear(), this.$pt = void 0, super.Reset()
    }
    SetBuffFinder(t) {
        this.aK0 = t
    }
    OnCueChanged(t, i, e, s) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 102, "BossBuffNumItem.OnCueChanged", ["isAdd", "" +
            s
        ], ["handleId", "" + t], ["mode", "" + e]), s ? this.$_C(t, i, e) : this.vag(t, e), this.BMC()
    }
    Tick(t) {
        this.bst ? 1 !== this.GTr && this.lK0() : this._K0()
    }
    $_C(t, i, e) {
        1 === e ? this.VX0 ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 102,
            "BossBuffNumItem.AddCue: PresenceMode 重复添加!", ["existingHandleId", "" + this.VX0.HandleId], [
                "newHandleId", "" + t
            ]) : this.VX0 = {
            EntityId: i,
            HandleId: t
        } : this.VX0 ? this.HX0 ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 102,
            "BossBuffNumItem.AddCue: StackMode 重复添加!", ["existingHandleId", "" + this.HX0.HandleId], [
                "newHandleId", "" + t
            ]) : this.HX0 = {
            EntityId: i,
            HandleId: t
        } : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 102,
            "BossBuffNumItem.AddCue: 添加 StackMode 前必须先有 PresenceMode 实例!", ["handleId", "" + t])
    }
    vag(t, i) {
        1 === i ? this.VX0 && this.VX0.HandleId === t ? (this.HX0 && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Battle", 102, "BossBuffNumItem.RemoveCue: PresenceMode 移除，同时清除 StackCue", [
                    "stackHandleId", "" + this.HX0.HandleId
                ]), this.HX0 = void 0), this.VX0 = void 0) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle",
                102, "BossBuffNumItem.RemoveCue: PresenceMode handleId 不匹配", ["expected", "" + this.VX0
                    ?.HandleId
                ], ["actual", "" + t]) : this.HX0 && this.HX0.HandleId === t ? this.HX0 = void 0 : Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("Battle", 102, "BossBuffNumItem.RemoveCue: StackMode handleId 不匹配", [
                "expected", "" + this.HX0?.HandleId
            ], ["actual", "" + t])
    }
    BMC() {
        var t, i = this.HX0 ?? this.VX0;
        i ? (t = this.HX0 ? 0 : 1, i = this.aK0?.(i.EntityId, i.HandleId), this.GTr = t, (this.bst = i) ? this
            .cK0(i) : (this.ShowBattleVisibleChildView(), this.lwr("Start"))) : this.poi()
    }
    _K0() {
        var t = this.HX0 ?? this.VX0;
        t && this.aK0 && (t = this.aK0(t.EntityId, t.HandleId)) && (this.GTr = this.HX0 ? 0 : 1, this.bst = t,
            this.cK0(t))
    }
    cK0(t) {
        var i = -1 === this.sK0,
            t = 1 === this.GTr ? 0 : t.StackCount;
        i ? (this.Jkl(t), this.FX0 = t, this.sK0 = 0, this.ShowBattleVisibleChildView(), this.lwr("Start"), 0 <
            t && this.jX0(0, t)) : (this.jX0(this.FX0, t), this.ShowBattleVisibleChildView())
    }
    poi() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 102, "BossBuffNumItem.Deactivate", ["hadBuff", "" +
                !!this.bst
            ], ["lastNum", "" + this.FX0]), this.bst = void 0, -1 !== this.sK0 && this.lwr("Close"), this.FX0 =
            0, this.sK0 = -1, this.HideBattleVisibleChildView()
    }
    Jkl(t) {
        this.Ast && this.Ast.SetText(t <= 0 ? "0" : t.toString())
    }
    lK0() {
        var t;
        this.bst && (t = this.bst.StackCount) !== this.FX0 && this.jX0(this.FX0, t)
    }
    jX0(t, i) {
        this.Jkl(i), t < (this.FX0 = i) && 0 <= t && this.lwr("LvUp");
        var e = this.bst?.Config?.StackLimitCount ?? 1,
            t = this.gK0(t, e),
            i = this.gK0(i, e);
        t !== i && this.$X0(t, i)
    }
    $X0(t, i) {
        var e = this.WX0(t, i);
        e ? (this.NX0 && this.$pt?.StopSequenceByKey(this.NX0, !1, !0), this.sK0 = i, this.NX0 = e, this.lwr(
            e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 102,
                "BossBuffNumItem.PlayStatusTransition: 非法状态转换!", ["from", "" + t], ["to", "" + i])
    }
    WX0(t, i) {
        return 0 === t && 1 === i ? "Status1to2" : 1 === t && 2 === i ? "Status2to3" : 2 === t && 0 === i ?
            "Status3to1" : void 0
    }
    gK0(t, i) {
        return i <= t && 0 < i ? 2 : 1 <= t ? 1 : 0
    }
    lwr(t) {
        this.$pt?.PlayLevelSequenceByName(t)
    }
}
exports.BossBuffNumItem = BossBuffNumItem;
//# sourceMappingURL=BossBuffNumItem.js.map
