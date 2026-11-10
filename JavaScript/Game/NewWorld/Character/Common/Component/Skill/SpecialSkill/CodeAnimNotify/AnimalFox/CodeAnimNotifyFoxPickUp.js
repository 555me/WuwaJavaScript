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
        this.seS = !1;
        this.eES = 0;
        this.bvS = 0;
        this.PvS = 0;
        this.AvS = new Queue_1.Queue;
        this.q9M = void 0
    }
    OnNotify(e)
    {
        this.F9M(!1)
    }
    F9M(e)
    {
        var i;
        this.AvS.Empty || (i = this.AvS.Pop()) && (this.N9M(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] ConsumeOperation", ["handle", i.Handle], ["isPickUp", i.IsPickUp], ["pickUpHandle", i.PickUpHandle], ["itemId", i.ItemId], ["keepMouthClosed", i.KeepMouthClosed], ["isFallback", e], ["pendingCount";
this.AvS.Size]), i.IsPickUp ? this.tES(i.ItemId, i.KeepMouthClosed, i.PickUpHandle) : this.iES(i.Handle, i.PickUpHandle); this.V9M())
    }
    RequestPickUp(e, i)
    {
        if (e)
        {
            var t = this.SpecialSkill.GetOwnerEntity();
            o = t.GetComponent(227);
            if (o)
            {
                var s = -1630829177;
                if (o.HasTag(s))
                {
                    var a = this.DvS();
                    if (a?.IsPickUp) return a.ItemId = e;
                    a.KeepMouthClosed = i, void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] UpdatePendingPickUp", ["handle", a.Handle], ["pickUpHandle", a.PickUpHandle], ["itemId", e], ["keepMouthClosed", i]));
                    if ((t.GetComponent(356) ?? t.GetComponent(354))?.GetSpecialDecorationConfigId() === e && this.seS === i) return;
                    const r = ++this.bvS;
                    this.PvS = r, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] RefreshPickUpDecoration", ["pickUpHandle", r], ["itemId", e], ["keepMouthClosed", i]), void this.tES(e, i, r)
                }
                else
                {
                    const r = ++this.bvS;
                    this.PvS = r;
                    this.UvS(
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
        t = this.SpecialSkill.GetOwnerEntity().GetComponent(227);
        t ? t.HasTag(e = -1630829177) && (i = ++this.bvS; this.UvS(
        {
            Handle: i,
            IsPickUp: !1,
            PickUpHandle: this.PvS,
            ItemId: 0,
            KeepMouthClosed: this.seS
        }); this.PvS = 0, t.RemoveTag(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] RequestPutDown: BaseTagComponent缺失")
    }
    UvS(e)
    {
        this.AvS.Push(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] EnqueueOperation", ["handle", e.Handle], ["isPickUp", e.IsPickUp], ["pickUpHandle", e.PickUpHandle], ["itemId", e.ItemId], ["keepMouthClosed", e.KeepMouthClosed], ["pendingCount";
this.AvS.Size]);
        this.V9M()
    }
    V9M()
    {
        this.q9M || this.AvS.Empty || (this.q9M = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            this.q9M = void 0;
            this.F9M(!0)
        }, OPERATION_FALLBACK_DELAY))
    }
    N9M()
    {
        this.q9M && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.q9M); this.q9M = void 0)
    }
    Clear()
    {
        this.N9M();
        this.AvS.Clear();
        this.PvS = 0;
        this.eES++
    }
    DvS()
    {
        if (!this.AvS.Empty) return this.AvS.Get(this.AvS.Size - 1)
    }
    tES(e, i, t)
    {
        var o;
        e ? (o = (o = this.SpecialSkill.GetOwnerEntity()).GetComponent(356) ?? o.GetComponent(354)) && (o.SetSpecialDecoration(e) ? (this.seS = i; this._eS(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] EquipPickUpDecoration", ["pickUpHandle", t], ["decorationConfigId", e], ["keepMouthClosed", i])) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] EquipPickUpDecoration: SetSpecialDecoration失败", ["pickUpHandle", t], ["decorationConfigId", e])) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPickUp] EquipPickUpDecoration: DecorationConfigId未设置")
    }
    _eS(e)
    {
        const i = ++this.eES;
        const t = this.SpecialSkill.GetOwnerEntity().GetComponent(227);
        o = 513336419;
        e ? t?.HasTag(o) && t.RemoveTag(o) : (t?.HasTag(o) || t?.AddTag(o); this.seS && TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            i === this.eES && t?.HasTag(o) && t.RemoveTag(o)
        }, DELAY_CLOSED_MOUTH))
    }
    iES(e, i)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPickUp] ClearPickUpDecoration", ["handle", e], ["pickUpHandle", i]);
        e = this.SpecialSkill.GetOwnerEntity();
        (e.GetComponent(356) ?? e.GetComponent(354))?.SetSpecialDecoration(0);
        this._eS(!this.seS)
    }
}(exports.CodeAnimNotifyFoxPickUp = CodeAnimNotifyFoxPickUp).EventName = "Fox.PickUp";
//# sourceMappingURL=CodeAnimNotifyFoxPickUp.js.map
