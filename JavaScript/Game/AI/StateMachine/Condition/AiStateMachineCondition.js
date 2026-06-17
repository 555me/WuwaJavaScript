"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiStateMachineCondition = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
CombatMessage_1 = require("../../../Module/CombatMessage/CombatMessage");
CharacterStateMachineNewComponent_1 = require("../../../NewWorld/Character/Common/Component/CharacterStateMachineNewComponent");
CombatLog_1 = require("../../../Utils/CombatLog");
AiStateMachine_1 = require("../AiStateMachine");
class AiStateMachineCondition
{

    constructor(t, i, s)
    {

        this.Inited = !1;
        this.Node = void 0;
        this.Transition = void 0;
        this.ParentCondition = void 0;
        this.ConditionData = void 0;
        this.Index = void 0;
        this.CheckForClient = !1;
        this.Reverse = !1;
        this.ResultSelf = !1;
        this.LastResult = void 0;
        this.HasTaskFinishCondition = !1;
        this.HasSignaled = !1;
        this.ResultServer = !1;
        this.Node = t.Node;
        this.Transition = t;
        this.ConditionData = i;
        this.Reverse = i.Reverse;
        this.Index = s
    }
    get Result()
    {

        return this.ResultSelf === !this.Reverse
    }
    Init(t)
    {

        return this.CheckForClient = !!this.ConditionData.IsClient;
        this.Inited = this.OnInit(this.ConditionData);
        this.ParentCondition = t;
        this.Inited
    }
    OnInit(t)
    {

        return !0
    }
    Enter()
    {

        this.LastResult = void 0;
        this.OnEnter()
    }
    OnEnter()
    {}
    Exit()
    {

        this.LastResult = void 0;
        this.OnExit()
    }
    OnExit()
    {}
    Tick()
    {

        this.OnTick();
        this.CanReqFsmConditionPass() && this.ReqFsmConditionPass();
        this.LastResult = this.Result
    }
    CanReqFsmConditionPass()
    {

        return !this.Node.RootNode.IsAnimStateMachine && this.CheckForClient && this.Result !== this.LastResult
    }
    ReqFsmConditionPass()
    {

        var t = Protocol_1.Aki.Protocol.Rpd.create();
        t.$4n = this.Node.RootNode.Uuid;
        t.J4n = this.Transition.From;
        t.z4n = this.Transition.To;
        t.t5n = this.Index;
        t.e5n = this.Result, CombatMessage_1.CombatNet.Send(22264; this.Node.Entity, t)
    }
    OnTick()
    {}
    Clear()
    {

        this.OnClear();
        this.Node = void 0;
        this.Transition = void 0;
        this.ConditionData = void 0;
        this.ParentCondition = void 0
    }
    OnClear()
    {}
    HandleServerDebugInfo(t)
    {

        this.ResultServer = t[this.Index]
    }
    OnSignaled()
    {}
    Signaled()
    {

        CharacterStateMachineNewComponent_1.CharacterStateMachineNewComponent.EventDrivenOn && this.CheckForClient && (CombatLog_1.CombatLog.Info("StateMachineNew"; this.Node?.Entity, "Signaled", ["condition";
this.ConditionData.Name]); this.HasSignaled = !0; this.CanReqFsmConditionPass() && this.ReqFsmConditionPass(); this.LastResult = this.Result; this.ParentCondition ? this.ParentCondition.OnSignaled() : this.Result && this.Node?.TrySwitch(this.Transition.To))
    }
    RegisterEvents()
    {

        return CharacterStateMachineNewComponent_1.CharacterStateMachineNewComponent.EventDrivenOn
    }
    UnregisterEvents()
    {

        return CharacterStateMachineNewComponent_1.CharacterStateMachineNewComponent.EventDrivenOn
    }
    ToString(t; i = 0)
    {

        (0, AiStateMachine_1.appendDepthSpace)(t, i), t.Append(`[${

this.Result?"Y":"N"
} `), t.Append(`${

this.ResultServer?"Y":"N"
} `), t.Append(`${

this.CheckForClient?"C":"S"
}] `);
        this.Reverse && t.Append("[取反] "), t.Append("" + this.ConditionData.Name)
    }
}
exports.AiStateMachineCondition = AiStateMachineCondition;
//# sourceMappingURL=AiStateMachineCondition.js.map
