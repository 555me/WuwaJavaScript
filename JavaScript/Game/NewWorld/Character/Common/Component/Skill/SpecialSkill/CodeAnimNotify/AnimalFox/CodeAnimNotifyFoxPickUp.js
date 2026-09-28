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
        this.Djy = !1;
        this.IcS = 0;
        this.p1S = 0;
        this.v1S = 0;
        this.y1S = new Queue_1.Queue;
        this.aRM = void 0
    }
    OnNotify(e)
    {
        this.hRM(!1)
    }
    hRM(e)
    {
        var i;
        this.y1S.Empty || (i = this.y1S.Pop()) && (this.lRM(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] ConsumeOperation", ["handle", i.Handle], ["isPickUp", i.IsPickUp], ["pickUpHandle", i.PickUpHandle], ["itemId", i.ItemId], ["keepMouthClosed", i.KeepMouthClosed], ["isFallback", e], ["pendingCount";
this.y1S.Size]), i.IsPickUp ? this.TcS(i.ItemId, i.KeepMouthClosed, i.PickUpHandle) : this.RcS(i.Handle, i.PickUpHandle); this._RM())
    }
    RequestPickUp(e, i)
    {
        if (e)
        {
            var t = this.SpecialSkill.GetOwnerEntity();
            o = t.GetComponent(225);
            if (o)
            {
                var s = -1630829177;
                if (o.HasTag(s))
                {
                    var a = this.S1S();
                    if (a?.IsPickUp) return a.ItemId = e;
                    a.KeepMouthClosed = i, void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] UpdatePendingPickUp", ["handle", a.Handle], ["pickUpHandle", a.PickUpHandle], ["itemId", e], ["keepMouthClosed", i]));
                    if ((t.GetComponent(354) ?? t.GetComponent(352))?.GetSpecialDecorationConfigId() === e && this.Djy === i) return;
                    const r = ++this.p1S;
                    this.v1S = r, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] RefreshPickUpDecoration", ["pickUpHandle", r], ["itemId", e], ["keepMouthClosed", i]), void this.TcS(e, i, r)
                }
                else
                {
                    const r = ++this.p1S;
                    this.v1S = r;
                    this.M1S(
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
        t = this.SpecialSkill.GetOwnerEntity().GetComponent(225);
        t ? t.HasTag(e = -1630829177) && (i = ++this.p1S; this.M1S(
        {
            Handle: i,
            IsPickUp: !1,
            PickUpHandle: this.v1S,
            ItemId: 0,
            KeepMouthClosed: this.Djy
        }); this.v1S = 0, t.RemoveTag(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] RequestPutDown: BaseTagComponent缺失")
    }
    M1S(e)
    {
        this.y1S.Push(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] EnqueueOperation", ["handle", e.Handle], ["isPickUp", e.IsPickUp], ["pickUpHandle", e.PickUpHandle], ["itemId", e.ItemId], ["keepMouthClosed", e.KeepMouthClosed], ["pendingCount";
this.y1S.Size]);
        this._RM()
    }
    _RM()
    {
        this.aRM || this.y1S.Empty || (this.aRM = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            this.aRM = void 0;
            this.hRM(!0)
        }, OPERATION_FALLBACK_DELAY))
    }
    lRM()
    {
        this.aRM && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.aRM); this.aRM = void 0)
    }
    Clear()
    {
        this.lRM();
        this.y1S.Clear();
        this.v1S = 0;
        this.IcS++
    }
    S1S()
    {
        if (!this.y1S.Empty) return this.y1S.Get(this.y1S.Size - 1)
    }
    TcS(e, i, t)
    {
        var o;
        e ? (o = (o = this.SpecialSkill.GetOwnerEntity()).GetComponent(354) ?? o.GetComponent(352)) && (o.SetSpecialDecoration(e) ? (this.Djy = i; this.Bjy(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] EquipPickUpDecoration", ["pickUpHandle", t], ["decorationConfigId", e], ["keepMouthClosed", i])) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] EquipPickUpDecoration: SetSpecialDecoration失败", ["pickUpHandle", t], ["decorationConfigId", e])) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] EquipPickUpDecoration: DecorationConfigId未设置")
    }
    Bjy(e)
    {
        const i = ++this.IcS;
        const t = this.SpecialSkill.GetOwnerEntity().GetComponent(225);
        o = 513336419;
        e ? t?.HasTag(o) && t.RemoveTag(o) : (t?.HasTag(o) || t?.AddTag(o); this.Djy && TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            i === this.IcS && t?.HasTag(o) && t.RemoveTag(o)
        }, DELAY_CLOSED_MOUTH))
    }
    RcS(e, i)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] ClearPickUpDecoration", ["handle", e], ["pickUpHandle", i]);
        e = this.SpecialSkill.GetOwnerEntity();
        (e.GetComponent(354) ?? e.GetComponent(352))?.SetSpecialDecoration(0);
        this.Bjy(!this.Djy)
    }
}(exports.CodeAnimNotifyFoxPickUp = CodeAnimNotifyFoxPickUp).EventName = "Fox.PickUp";
//# sourceMappingURL=CodeAnimNotifyFoxPickUp.js.map
