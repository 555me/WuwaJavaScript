"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InteractionStateMachine = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
InteractionStateDefine_1 = require("./InteractionStateDefine");
class InteractionStateMachine
{
    constructor()
    {
        this.le = Object.assign(new InteractionStateDefine_1.InteractionSnapshot,
        {
            State: InteractionStateDefine_1.EInteractionState.Idle
        })
    }
    Snapshot()
    {
        return this.le
    }
    IsIdle()
    {
        return this.le.State === InteractionStateDefine_1.EInteractionState.Idle
    }
    IsHolding()
    {
        return this.le.State === InteractionStateDefine_1.EInteractionState.Holding
    }
    IsSticky()
    {
        return this.le.State === InteractionStateDefine_1.EInteractionState.Sticky
    }
    IsBlocking()
    {
        return this.le.State === InteractionStateDefine_1.EInteractionState.Holding || this.le.State === InteractionStateDefine_1.EInteractionState.Sticky
    }
    GetPayLoad()
    {
        return this.le.PayLoad
    }
    IsBlockingOwnedBy(t, e)
    {
        var n = this.le.PayLoad;
        return void 0 !== n && n.Visual.Source === t && n.Visual.SourceUid === e
    }
    CheckIsInState(t, e)
    {
        var n = this.le.PayLoad;
        return void 0 !== n && n.Visual.SourceUid === t && this.le.State === e
    }
    EnterHolding(t, e, n, i; a = void 0)
    {
        this.le.State !== InteractionStateDefine_1.EInteractionState.Idle && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[InteractionFSM] EnterHolding 时已在 ${this.le.State}，先取消旧 entry`); this.CancelCurrent());
        this.le = Object.assign(new InteractionStateDefine_1.InteractionSnapshot,
        {
            State: InteractionStateDefine_1.EInteractionState.Holding,
            PayLoad: Object.assign(new InteractionStateDefine_1.InteractionPayload,
            {
                Adapter: t,
                Visual: e,
                LastSucAnchor: n,
                LastTarget: i,
                SourceView: a
            })
        });
        this.oiM()
    }
    EnterSticky(t, e, n, i; a = void 0)
    {
        this.le.State !== InteractionStateDefine_1.EInteractionState.Idle && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[InteractionFSM] EnterSticky 时已在 ${this.le.State}，先取消旧 entry`); this.CancelCurrent());
        this.le = Object.assign(new InteractionStateDefine_1.InteractionSnapshot,
        {
            State: InteractionStateDefine_1.EInteractionState.Sticky,
            PayLoad: Object.assign(new InteractionStateDefine_1.InteractionPayload,
            {
                Adapter: t,
                Visual: e,
                LastSucAnchor: n,
                LastTarget: i,
                SourceView: a
            })
        });
        this.oiM()
    }
    ExitBlocking()
    {
        var t;
        if (this.le.State !== InteractionStateDefine_1.EInteractionState.Idle) return t = this.le.PayLoad;
        this.le = Object.assign(new InteractionStateDefine_1.InteractionSnapshot,
        {
            State: InteractionStateDefine_1.EInteractionState.Idle
        });
        this.oiM(), t
    }
    StickyToHolding(t = void 0)
    {
        this.le.State === InteractionStateDefine_1.EInteractionState.Sticky && void 0 !== this.le.PayLoad && (void 0 !== t && (this.le.PayLoad.LastTarget = t); this.le = Object.assign(new InteractionStateDefine_1.InteractionSnapshot,
        {
            State: InteractionStateDefine_1.EInteractionState.Holding,
            PayLoad: this.le.PayLoad
        }); this.oiM())
    }
    CancelCurrent()
    {
        var t;
        this.le.State !== InteractionStateDefine_1.EInteractionState.Idle && void 0 !== this.le.PayLoad && (t = this.le.PayLoad; this.le = Object.assign(new InteractionStateDefine_1.InteractionSnapshot,
        {
            State: InteractionStateDefine_1.EInteractionState.Idle
        }), t.Adapter.Cancel(t.Visual, t.LastSucAnchor), t.SourceView?.OnDragSourceEnd(); this.oiM())
    }
    oiM()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.le.State)
    }
}
exports.InteractionStateMachine = InteractionStateMachine;
//# sourceMappingURL=InteractionStateMachine.js.map
