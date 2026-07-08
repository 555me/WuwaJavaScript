"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DgmClawStateController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
DgmClawGrabState_1 = require("./DgmClawGrabState");
DgmClawIdleState_1 = require("./DgmClawIdleState");
DgmClawMovingDownState_1 = require("./DgmClawMovingDownState");
DgmClawMovingUpState_1 = require("./DgmClawMovingUpState");
DgmClawReleaseState_1 = require("./DgmClawReleaseState");
DgmClawResetState_1 = require("./DgmClawResetState");
class DgmClawStateController
{
    constructor(t, e, i, s, a)
    {
        this.OQt = void 0;
        this.ZOe = void 0;
        this.uLp = void 0;
        this.cLp = [];
        this.Xtn = void 0;
        this.Fhp = void 0;
        this.Nhp = void 0;
        this.Vhp = void 0;
        this.Tgp = void 0;
        this.Sbo = void 0;
        this.m10 = void 0;
        this.g10 = new Map;
        this.yDv = [];
        this.qhp = void 0;
        this.dLp = () =>
        {
            this.yri()
        };
        this.OQt = t;
        this.m10 = e;
        this.Xtn = new DgmClawIdleState_1.DgmClawIdleState(this.OQt, e, i, a);
        this.Fhp = new DgmClawMovingDownState_1.DgmClawMovingDownState(this.OQt, e, i, s, a);
        this.Nhp = new DgmClawMovingUpState_1.DgmClawMovingUpState(this.OQt, e, i, s, a);
        this.Vhp = new DgmClawGrabState_1.DgmClawGrabState(this.OQt, e, i, a);
        this.Tgp = new DgmClawReleaseState_1.DgmClawReleaseState(this.OQt, e, i, a);
        this.Sbo = new DgmClawResetState_1.DgmClawResetState(this.OQt, e, i, a), EventSystem_1.EventSystem.AddWithTarget(this.OQt.Entity, EventDefine_1.EEventName.OnDollGrabMachineClawStateEnd; this.dLp)
    }
    get ClawAnimSeqActor()
    {
        return this.qhp
    }
    Init()
    {
        for (let t = 0; t < this.m10.Tags.Num(); t++)
        {
            var e = this.m10.Tags.Get(t);
            if (e.toString().startsWith("Claw_"))
            {
                this.g10.set(e; this.m10);
                this.yDv.push(this.m10);
                break
            }
        }
        this.f10(this.m10);
        var t = ActorSystem_1.ActorSystem.Get(UE.KuroLevelSequenceActor.StaticClass(); this.OQt.ActorTransform, void 0, !1);
        if (t)
        {
            t.SetSequence(ModelManager_1.ModelManager.DollGrabModel.DollGrabClawSequence);
            var i, s;
            a = UE.NewArray(UE.Actor);
            for ([i, s] of this.g10) a.Add(s);
            t.SetBindingByTag(i, a), a.Empty();
            this.qhp = t
        }
    }
    Dispose()
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.OQt.Entity, EventDefine_1.EEventName.OnDollGrabMachineClawStateEnd; this.dLp);
        this.qhp?.IsValid() && ActorSystem_1.ActorSystem.Put("DgmClawStateController.Dispose"; this.qhp);
        this.qhp = void 0;
        this.g10.clear();
        this.yDv.splice(0; this.yDv.length)
    }
    SetTargetState(t)
    {
        t !== this.ZOe?.ClawState && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 设置钩爪目标状态", ["CurClawState";
this.ZOe?.ClawState], ["newState", t]); this.cLp.push(t); 1 === this.cLp.length || 0 === this.ZOe?.ClawState) && this.yri()
    }
    yri()
    {
        if (0 !== this.cLp.length)
        {
            let t = void 0;
            if (void 0 !== (t = this.ZOe ? this.ZOe?.TargetState : this.cLp[0]))
            {
                switch (this.ZOe && (this.ZOe.Exit(); this.uLp = this.ZOe.ClawState), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 钩爪状态流转", ["CurClawState";
this.ZOe?.ClawState], ["nextState", t]), t)
                {
                    case 0:
                        this.ZOe = this.Xtn;
                        break;
                    case 1:
                        this.ZOe = this.Fhp;
                        break;
                    case 2:
                        this.ZOe = this.Nhp;
                        break;
                    case 3:
                        this.ZOe = this.Vhp;
                        break;
                    case 4:
                        this.ZOe = this.Tgp;
                        break;
                    case 5:
                        this.ZOe = this.Sbo;
                        break;
                    default:
                        return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("DollGrabMachine", 93, "[DollGrabMachineComp] 无效的钩爪状态", ["nextState", t]))
                }
                this.ZOe && (this.ZOe.Enter(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineClawStateStart; this.ZOe.ClawState));
                this.ZOe?.ClawState === this.cLp[0] && this.cLp.shift()
            }
        }
    }
    get LastState()
    {
        return this.uLp
    }
    get CurrentState()
    {
        return this.ZOe
    }
    f10(t)
    {
        var e = (0, puerts_1.$ref)(void 0);
        i = (t.GetAttachedActors(e), (0, puerts_1.$unref)(e));
        s = i.Num();
        for (let t = 0; t < s; t++)
        {
            var a = i.Get(t);
            for (let t = 0; t < a.Tags.Num(); t++)
            {
                var r = a.Tags.Get(t);
                if (r.toString().startsWith("Claw_"))
                {
                    this.g10.set(r, a);
                    break
                }
            }
            this.f10(a)
        }
    }
    CheckActorInClawPart(t)
    {
        return this.yDv.includes(t)
    }
}
exports.DgmClawStateController = DgmClawStateController;
//# sourceMappingURL=DgmClawStateController.js.map
