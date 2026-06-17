"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ManipulateInteractHandlerBase = void 0;
const CharacterBuffIds_1 = require("../Abilities/CharacterBuffIds");
class ManipulateInteractHandlerBase {
    constructor(t) {
        this.Context = t
    }
    ApplyInteractBuff() {
        var t = this.Context.ActorComp.CreatureData.GetRoleConfig()
            .RoleBody;
        this.Context.CurBuffId = "MaleXL" === t ? CharacterBuffIds_1.buffId.ManipulateInteractBuffIdMaleX :
            CharacterBuffIds_1.buffId.ManipulateInteractBuffId, this.Context.BuffComp.AddBuff(this.Context
                .CurBuffId, {
                    InstigatorId: this.Context.CreatureDataComp.GetCreatureDataId(),
                    Level: 1,
                    Reason: "[CharacterManipulateInteractComponent]"
                })
    }
    RemoveInteractBuffImmediate() {
        this.Context.BuffComp && this.Context.CurBuffId && (this.Context.BuffComp.RemoveBuff(this.Context.CurBuffId,
            -1, "[CharacterManipulateInteractComponent]"), this.Context.CurBuffId = void 0)
    }
}
exports.ManipulateInteractHandlerBase = ManipulateInteractHandlerBase;
//# sourceMappingURL=ManipulateInteractHandlerBase.js.map
