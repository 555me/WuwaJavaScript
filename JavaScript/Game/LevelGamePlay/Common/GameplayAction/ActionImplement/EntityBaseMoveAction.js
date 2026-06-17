"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EntityMoveAction = void 0;
const GameplayAction_1 = require("../GameplayAction");
class EntityMoveAction extends GameplayAction_1.GameplayAction
{

    constructor()
    {

        super(...arguments);
        this.NeedTickInner = !0;
        this.Config = void 0;
        this.MoveEntityHandle = void 0;
        this.TargetLocation = void 0;
        this.TargetRotator = void 0
    }
    Init(t, i, s, o)
    {

        this.MoveEntityHandle = t;
        this.Config = i;
        this.TargetLocation = s;
        this.TargetRotator = o
    }
    GetMoveActorComp()
    {

        if (this.MoveEntityHandle?.IsInit) return this.MoveEntityHandle.Entity.GetComponent(1)
    }
}
exports.EntityMoveAction = EntityMoveAction;
//# sourceMappingURL=EntityBaseMoveAction.js.map
