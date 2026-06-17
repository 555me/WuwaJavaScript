"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AiStateMachineStateCollisionChannel = void 0;
const UE = require("ue");
AiStateMachineState_1 = require("./AiStateMachineState");
class AiStateMachineStateCollisionChannel extends AiStateMachineState_1.AiStateMachineState
{

    constructor()
    {

        super(...arguments);
        this.IgnoreChannels = void 0;
        this.mEm = new Map
    }
    OnInit(t)
    {

        this.IgnoreChannels = [];
        for (const e of t.BindCollisionChannel.IgnoreChannels) this.IgnoreChannels.push(e);
        return !0
    }
    OnActivate()
    {

        var e = this.Node.ActorComponent.Actor.K2_GetComponentsByClass(UE.ShapeComponent.StaticClass());
        for (const n of this.IgnoreChannels)
        {

            this.mEm.set(n, new Map);
            var i = this.mEm.get(n);
            for (let t = 0; t < e.Num(); t++)
            {

                var a = e.Get(t);
                s = a.GetCollisionResponseToChannel(n);
                i.set(a, s);
                a.SetCollisionResponseToChannel(n, 0)
            }
        }
    }
    OnDeactivate()
    {

        var e = this.Node.ActorComponent.Actor.K2_GetComponentsByClass(UE.ShapeComponent.StaticClass());
        for (const n of this.IgnoreChannels)
        {

            var i = this.mEm.get(n);
            if (i)
                for (let t = 0; t < e.Num(); t++)
                {

                    var a = e.Get(t);
                    s = i.get(a);
                    s && a.SetCollisionResponseToChannel(n, s)
                }
        }
        this.mEm.clear()
    }
}
exports.AiStateMachineStateCollisionChannel = AiStateMachineStateCollisionChannel;
//# sourceMappingURL=AiStateMachineStateCollisionChannel.js.map
