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
        this.wY0 = 0;
        this.QK0 = -1;
        this.GTr = 0;
        this.XK0 = void 0;
        this.$pt = void 0;
        this.bY0 = void 0;
        this.PY0 = void 0;
        this.AY0 = void 0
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
        this.PY0 = void 0;
        this.AY0 = void 0;
        this.$pt?.Clear();
        this.$pt = void 0, super.OnBeforeDestroy()
    }
    Reset()
    {
        this.bst = void 0;
        this.wY0 = 0;
        this.QK0 = -1;
        this.GTr = 0;
        this.XK0 = void 0;
        this.PY0 = void 0;
        this.AY0 = void 0;
        this.$pt?.Clear();
        this.$pt = void 0, super.Reset()
    }
    SetBuffFinder(t)
    {
        this.XK0 = t
    }
    OnCueChanged(t, i, e, s)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 103, "BossBuffNumItem.OnCueChanged", ["isAdd", "" + s], ["handleId", "" + t], ["mode", "" + e]), s ? this.$_C(t, i, e) : this.vag(t, e);
        this.BMC()
    }
    Tick(t)
    {
        this.bst ? 1 !== this.GTr && this.zK0() : this.JK0()
    }
    $_C(t, i, e)
    {
        1 === e ? this.PY0 ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "BossBuffNumItem.AddCue: PresenceMode 重复添加!", ["existingHandleId", "" + this.PY0.HandleId], ["newHandleId", "" + t]) : this.PY0 = {
            EntityId: i,
            HandleId: t
        } : this.PY0 ? this.AY0 ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "BossBuffNumItem.AddCue: StackMode 重复添加!", ["existingHandleId", "" + this.AY0.HandleId], ["newHandleId", "" + t]) : this.AY0 = {
            EntityId: i,
            HandleId: t
        } : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "BossBuffNumItem.AddCue: 添加 StackMode 前必须先有 PresenceMode 实例!", ["handleId", "" + t])
    }
    vag(t, i)
    {
        1 === i ? this.PY0 && this.PY0.HandleId === t ? (this.AY0 && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 103, "BossBuffNumItem.RemoveCue: PresenceMode 移除，同时清除 StackCue", ["stackHandleId", "" + this.AY0.HandleId]); this.AY0 = void 0); this.PY0 = void 0) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 103, "BossBuffNumItem.RemoveCue: PresenceMode handleId 不匹配", ["expected", "" + this.PY0?.HandleId], ["actual", "" + t]) : this.AY0 && this.AY0.HandleId === t ? this.AY0 = void 0 : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 103, "BossBuffNumItem.RemoveCue: StackMode handleId 不匹配", ["expected", "" + this.AY0?.HandleId], ["actual", "" + t])
    }
    BMC()
    {
        var t;
        i = this.AY0 ?? this.PY0;
        i ? (t = this.AY0 ? 0 : 1; i = this.XK0?.(i.EntityId, i.HandleId); this.GTr = t, (this.bst = i) ? this.eQ0(i) : (this.ShowBattleVisibleChildView(); this.lwr("Start"))) : this.poi()
    }
    JK0()
    {
        var t = this.AY0 ?? this.PY0;
        t && this.XK0 && (t = this.XK0(t.EntityId, t.HandleId)) && (this.GTr = this.AY0 ? 0 : 1; this.bst = t; this.eQ0(t))
    }
    eQ0(t)
    {
        var i = -1 === this.QK0;
        t = 1 === this.GTr ? 0 : t.StackCount;
        i ? (this.Jkl(t); this.wY0 = t; this.QK0 = 0; this.ShowBattleVisibleChildView(); this.lwr("Start"), 0 < t && this.UY0(0, t)) : (this.UY0(this.wY0, t); this.ShowBattleVisibleChildView())
    }
    poi()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 103, "BossBuffNumItem.Deactivate", ["hadBuff", "" + !!this.bst], ["lastNum", "" + this.wY0]);
        this.bst = void 0, -1 !== this.QK0 && this.lwr("Close");
        this.wY0 = 0;
        this.QK0 = -1;
        this.HideBattleVisibleChildView()
    }
    Jkl(t)
    {
        this.Ast && this.Ast.SetText(t <= 0 ? "0" : t.toString())
    }
    zK0()
    {
        var t;
        this.bst && (t = this.bst.StackCount) !== this.wY0 && this.UY0(this.wY0, t)
    }
    UY0(t, i)
    {
        this.Jkl(i), t < (this.wY0 = i) && 0 <= t && this.lwr("LvUp");
        var e = this.bst?.Config?.StackLimitCount ?? 1;
        t = this.rQ0(t, e);
        i = this.rQ0(i, e);
        t !== i && this.DY0(t, i)
    }
    DY0(t, i)
    {
        var e = this.xY0(t, i);
        e ? (this.bY0 && this.$pt?.StopSequenceByKey(this.bY0, !1, !0); this.QK0 = i; this.bY0 = e; this.lwr(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 103, "BossBuffNumItem.PlayStatusTransition: 非法状态转换!", ["from", "" + t], ["to", "" + i])
    }
    xY0(t, i)
    {
        return 0 === t && 1 === i ? "Status1to2" : 1 === t && 2 === i ? "Status2to3" : 2 === t && 0 === i ? "Status3to1" : void 0
    }
    rQ0(t, i)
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
