"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiChildViewData = void 0;
const Log_1 = require("../../../Core/Common/Log");
VisibleStateUtil_1 = require("./VisibleStateUtil");
battleUiChildren = [0, 14, 15, 16, 17, 18, 19, 20, 27, 26, 38, 39, 40, 41];
class BattleUiChildViewData
{
    constructor()
    {
        this.EQe = [];
        this.jXv = [];
        this.SQe = new Map;
        this.uD1 = new Set
    }
    AddBattleUiCommonChildVisibleReason(t)
    {
        this.uD1.add(t);
        this.SetChildrenVisible(0, battleUiChildren, 0 < this.uD1.size)
    }
    RemoveBattleUiCommonChildVisibleReason(t)
    {
        this.uD1.delete(t);
        this.SetChildrenVisible(0, battleUiChildren, 0 < this.uD1.size)
    }
    Init()
    {
        this.EQe.length = 0;
        for (let t = this.jXv.length = 0; t < 46; t++) this.EQe.push(1);
        this.jXv.push(new Array(21).fill(0));
        this.jXv[t][0] = 1;
        this.EQe.push(0);
        this.jXv.push(new Array(21).fill(0))
    }
    OnLeaveLevel()
    {}
    Clear()
    {}
    GetChildVisible(t)
    {
        return 0 === this.EQe[t]
    }
    SetChildVisible(t, i, e; l = !0; s = 0)
    {
        var o = this.EQe[i];
        h = this.jXv[i][t];
        h = VisibleStateUtil_1.VisibleStateUtil.SetVisible(h, e, s);
        h = 0 === (this.jXv[i][t] = h);
        h = VisibleStateUtil_1.VisibleStateUtil.SetVisible(o, h, t);
        return this.EQe[i] = h, !l || o === h || 0 !== o && 0 !== h || this.yQe(i);
        19 === i && Log_1.Log.CheckInfo() && Log_1.Log.Info("BattleUiSet", 94, "SetChildVisible", ["visibleReason", t], ["childType", i], ["bVisible", e], ["subVisibleReason", s]);
        0 === h
    }
    SetChildrenVisible(t, i, e; l = !0; s = 0)
    {
        for (const o of i) this.SetChildVisible(t, o, e, l, s)
    }
    HideBattleView(i, t; e = 0)
    {
        for (let t = 0; t < 46; t++) this.SetChildVisible(i, t, !1, !1, e);
        if (t)
            for (const l of t) this.SetChildVisible(i, l, !0, !1, e);
        this.IQe()
    }
    ShowBattleView(i; e = 0)
    {
        for (let t = 0; t < 46; t++) this.SetChildVisible(i, t, !0, !1, e);
        this.IQe()
    }
    GetVisibleByReason(t, i)
    {
        return VisibleStateUtil_1.VisibleStateUtil.GetVisibleByType(this.EQe[t], i)
    }
    AddCallback(t, i)
    {
        let e = this.SQe.get(t);
        e || (e = []; this.SQe.set(t, e)), e.push(i)
    }
    RemoveCallback(t, i)
    {
        t = this.SQe.get(t);
        t && -1 !== (i = t.indexOf(i)) && t.splice(i, 1)
    }
    yQe(t)
    {
        t = this.SQe.get(t);
        if (t)
            for (const i of t) i()
    }
    IQe()
    {
        try
        {
            for (const t of this.SQe.values())
                for (const i of t) i()
        }
        catch (t)
        {
            t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 17, "childViewError", t, ["", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "childViewError", ["error", t])
        }
    }
    DebugLogAllChildState()
    {
        for (let i = 0; i < 47; i++)
            if (0 !== this.EQe[i])
                for (let t = 0; t < 21; t++)
                    if (!VisibleStateUtil_1.VisibleStateUtil.GetVisibleByType(this.EQe[i], t))
                    {
                        var e = this.jXv[i]?.[t] ?? 0;
                        l = [];
                        for (let t = 0; t < 31; t++) VisibleStateUtil_1.VisibleStateUtil.GetVisibleByType(e, t) || l.push(t);
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "界面被隐藏", ["编号", i], ["原因", t], ["子原因", l.join(",")])
                    }
    }
}
exports.BattleUiChildViewData = BattleUiChildViewData;
//# sourceMappingURL=BattleUiChildViewData.js.map
