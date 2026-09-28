"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BossBuffNumItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
BattleVisibleChildView_1 = require("./BattleChildView/BattleVisibleChildView");
class BossBuffNumItem extends BattleVisibleChildView_1.BattleVisibleChildView
{
    constructor()
    {
        super(...arguments);
        this.Ast = void 0;
        this.bst = void 0;
        this.DJ0 = 0;
        this.pQ0 = -1;
        this.GTr = 0;
        this.vQ0 = void 0;
        this.$pt = void 0;
        this.xJ0 = void 0;
        this.BJ0 = void 0;
        this.kJ0 = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {
        this.InitChildType(11);
        this.Ast = this.GetText(0);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy()
    {
        this.bst = void 0;
        this.BJ0 = void 0;
        this.kJ0 = void 0;
        this.$pt?.Clear();
        this.$pt = void 0, super.OnBeforeDestroy()
    }
    Reset()
    {
        this.bst = void 0;
        this.DJ0 = 0;
        this.pQ0 = -1;
        this.GTr = 0;
        this.vQ0 = void 0;
        this.BJ0 = void 0;
        this.kJ0 = void 0;
        this.$pt?.Clear();
        this.$pt = void 0, super.Reset()
    }
    SetBuffFinder(t)
    {
        this.vQ0 = t
    }
    OnCueChanged(t, i, e, s)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 104, "BossBuffNumItem.OnCueChanged", ["isAdd", "" + s], ["handleId", "" + t], ["mode", "" + e]), s ? this.$_C(t, i, e) : this.vag(t, e);
        this.BMC()
    }
    Tick(t)
    {
        this.bst ? 1 !== this.GTr && this.SQ0() : this.MQ0()
    }
    $_C(t, i, e)
    {
        1 === e ? this.BJ0 ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "BossBuffNumItem.AddCue: PresenceMode 重复添加!", ["existingHandleId", "" + this.BJ0.HandleId], ["newHandleId", "" + t]) : this.BJ0 = {
            EntityId: i,
            HandleId: t
        } : this.BJ0 ? this.kJ0 ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "BossBuffNumItem.AddCue: StackMode 重复添加!", ["existingHandleId", "" + this.kJ0.HandleId], ["newHandleId", "" + t]) : this.kJ0 = {
            EntityId: i,
            HandleId: t
        } : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "BossBuffNumItem.AddCue: 添加 StackMode 前必须先有 PresenceMode 实例!", ["handleId", "" + t])
    }
    vag(t, i)
    {
        1 === i ? this.BJ0 && this.BJ0.HandleId === t ? (this.kJ0 && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 104, "BossBuffNumItem.RemoveCue: PresenceMode 移除，同时清除 StackCue", ["stackHandleId", "" + this.kJ0.HandleId]); this.kJ0 = void 0); this.BJ0 = void 0) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "BossBuffNumItem.RemoveCue: PresenceMode handleId 不匹配", ["expected", "" + this.BJ0?.HandleId], ["actual", "" + t]) : this.kJ0 && this.kJ0.HandleId === t ? this.kJ0 = void 0 : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 104, "BossBuffNumItem.RemoveCue: StackMode handleId 不匹配", ["expected", "" + this.kJ0?.HandleId], ["actual", "" + t])
    }
    BMC()
    {
        var t;
        i = this.kJ0 ?? this.BJ0;
        i ? (t = this.kJ0 ? 0 : 1; i = this.vQ0?.(i.EntityId, i.HandleId); this.GTr = t, (this.bst = i) ? this.IQ0(i) : (this.ShowBattleVisibleChildView(); this.lwr("Start"))) : this.poi()
    }
    MQ0()
    {
        var t = this.kJ0 ?? this.BJ0;
        t && this.vQ0 && (t = this.vQ0(t.EntityId, t.HandleId)) && (this.GTr = this.kJ0 ? 0 : 1; this.bst = t; this.IQ0(t))
    }
    IQ0(t)
    {
        var i = -1 === this.pQ0;
        t = 1 === this.GTr ? 0 : t.StackCount;
        i ? (this.Jkl(t); this.DJ0 = t; this.pQ0 = 0; this.ShowBattleVisibleChildView(); this.lwr("Start"), 0 < t && this.GJ0(0, t)) : (this.GJ0(this.DJ0, t); this.ShowBattleVisibleChildView())
    }
    poi()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 104, "BossBuffNumItem.Deactivate", ["hadBuff", "" + !!this.bst], ["lastNum", "" + this.DJ0]);
        this.bst = void 0, -1 !== this.pQ0 && this.lwr("Close");
        this.DJ0 = 0;
        this.pQ0 = -1;
        this.HideBattleVisibleChildView()
    }
    Jkl(t)
    {
        this.Ast && this.Ast.SetText(t <= 0 ? "0" : t.toString())
    }
    SQ0()
    {
        var t;
        this.bst && (t = this.bst.StackCount) !== this.DJ0 && this.GJ0(this.DJ0, t)
    }
    GJ0(t, i)
    {
        this.Jkl(i), t < (this.DJ0 = i) && 0 <= t && this.lwr("LvUp");
        var e = this.bst?.Config?.StackLimitCount ?? 1;
        t = this.LQ0(t, e);
        i = this.LQ0(i, e);
        t !== i && this.qJ0(t, i)
    }
    qJ0(t, i)
    {
        var e = this.OJ0(t, i);
        e ? (this.xJ0 && this.$pt?.StopSequenceByKey(this.xJ0, !1, !0); this.pQ0 = i; this.xJ0 = e; this.lwr(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "BossBuffNumItem.PlayStatusTransition: 非法状态转换!", ["from", "" + t], ["to", "" + i])
    }
    OJ0(t, i)
    {
        return 0 === t && 1 === i ? "Status1to2" : 1 === t && 2 === i ? "Status2to3" : 2 === t && 0 === i ? "Status3to1" : void 0
    }
    LQ0(t, i)
    {
        return i <= t && 0 < i ? 2 : 1 <= t ? 1 : 0
    }
    lwr(t)
    {
        this.$pt?.PlayLevelSequenceByName(t)
    }
}
exports.BossBuffNumItem = BossBuffNumItem;
//# sourceMappingURL=BossBuffNumItem.js.map
