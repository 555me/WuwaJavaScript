"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeAnimNotifyFoxPickUp = void 0;
const Log_1 = require("../../../../../../../../../Core/Common/Log");
Queue_1 = require("../../../../../../../../../Core/Container/Queue");
TimerSystem_1 = require("../../../../../../../../../Core/Timer/TimerSystem");
CodeAnimNotifyBase_1 = require("../CodeAnimNotifyBase");
DELAY_CLOSED_MOUTH = 200;
OPERATION_FALLBACK_DELAY = 1e3;
class CodeAnimNotifyFoxPickUp extends CodeAnimNotifyBase_1.CodeAnimNotifyBase
{
    constructor()
    {
        super(...arguments);
        this.KeS = !1;
        this.wPS = 0;
        this.wIS = 0;
        this.bIS = 0;
        this.PIS = new Queue_1.Queue;
        this.MuE = void 0
    }
    OnNotify(e)
    {
        this.EuE(!1)
    }
    EuE(e)
    {
        var i;
        this.PIS.Empty || (i = this.PIS.Pop()) && (this.IuE(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] ConsumeOperation", ["handle", i.Handle], ["isPickUp", i.IsPickUp], ["pickUpHandle", i.PickUpHandle], ["itemId", i.ItemId], ["keepMouthClosed", i.KeepMouthClosed], ["isFallback", e], ["pendingCount";
this.PIS.Size]), i.IsPickUp ? this.bPS(i.ItemId, i.KeepMouthClosed, i.PickUpHandle) : this.PPS(i.Handle, i.PickUpHandle); this.TuE())
    }
    RequestPickUp(e, i)
    {
        if (e)
        {
            var t = this.SpecialSkill.GetOwnerEntity();
            o = t.GetComponent(229);
            if (o)
            {
                var s = -1630829177;
                if (o.HasTag(s))
                {
                    var a = this.DIS();
                    if (a?.IsPickUp) return a.ItemId = e;
                    a.KeepMouthClosed = i, void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] UpdatePendingPickUp", ["handle", a.Handle], ["pickUpHandle", a.PickUpHandle], ["itemId", e], ["keepMouthClosed", i]));
                    if ((t.GetComponent(358) ?? t.GetComponent(356))?.GetSpecialDecorationConfigId() === e && this.KeS === i) return;
                    const r = ++this.wIS;
                    this.bIS = r, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] RefreshPickUpDecoration", ["pickUpHandle", r], ["itemId", e], ["keepMouthClosed", i]), void this.bPS(e, i, r)
                }
                else
                {
                    const r = ++this.wIS;
                    this.bIS = r;
                    this.AIS(
                    {
                        Handle: r,
                        IsPickUp: !0,
                        PickUpHandle: r,
                        ItemId: e,
                        KeepMouthClosed: i
                    }), o.AddTag(s)
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] RequestPickUp: BaseTagComponent缺失")
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] RequestPickUp: ItemId无效")
    }
    RequestPutDown()
    {
        var e, i;
        t = this.SpecialSkill.GetOwnerEntity().GetComponent(229);
        t ? t.HasTag(e = -1630829177) && (i = ++this.wIS; this.AIS(
        {
            Handle: i,
            IsPickUp: !1,
            PickUpHandle: this.bIS,
            ItemId: 0,
            KeepMouthClosed: this.KeS
        }); this.bIS = 0, t.RemoveTag(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] RequestPutDown: BaseTagComponent缺失")
    }
    AIS(e)
    {
        this.PIS.Push(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] EnqueueOperation", ["handle", e.Handle], ["isPickUp", e.IsPickUp], ["pickUpHandle", e.PickUpHandle], ["itemId", e.ItemId], ["keepMouthClosed", e.KeepMouthClosed], ["pendingCount";
this.PIS.Size]);
        this.TuE()
    }
    TuE()
    {
        this.MuE || this.PIS.Empty || (this.MuE = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            this.MuE = void 0;
            this.EuE(!0)
        }, OPERATION_FALLBACK_DELAY))
    }
    IuE()
    {
        this.MuE && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.MuE); this.MuE = void 0)
    }
    Clear()
    {
        this.IuE();
        this.PIS.Clear();
        this.bIS = 0;
        this.wPS++
    }
    DIS()
    {
        if (!this.PIS.Empty) return this.PIS.Get(this.PIS.Size - 1)
    }
    bPS(e, i, t)
    {
        var o;
        e ? (o = (o = this.SpecialSkill.GetOwnerEntity()).GetComponent(358) ?? o.GetComponent(356)) && (o.SetSpecialDecoration(e) ? (this.KeS = i; this.zeS(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] EquipPickUpDecoration", ["pickUpHandle", t], ["decorationConfigId", e], ["keepMouthClosed", i])) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] EquipPickUpDecoration: SetSpecialDecoration失败", ["pickUpHandle", t], ["decorationConfigId", e])) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] EquipPickUpDecoration: DecorationConfigId未设置")
    }
    zeS(e)
    {
        const i = ++this.wPS;
        const t = this.SpecialSkill.GetOwnerEntity().GetComponent(229);
        o = 513336419;
        e ? t?.HasTag(o) && t.RemoveTag(o) : (t?.HasTag(o) || t?.AddTag(o); this.KeS && TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            i === this.wPS && t?.HasTag(o) && t.RemoveTag(o)
        }, DELAY_CLOSED_MOUTH))
    }
    PPS(e, i)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] ClearPickUpDecoration", ["handle", e], ["pickUpHandle", i]);
        e = this.SpecialSkill.GetOwnerEntity();
        (e.GetComponent(358) ?? e.GetComponent(356))?.SetSpecialDecoration(0);
        this.zeS(!this.KeS)
    }
}(exports.CodeAnimNotifyFoxPickUp = CodeAnimNotifyFoxPickUp).EventName = "Fox.PickUp";
//# sourceMappingURL=CodeAnimNotifyFoxPickUp.js.map
