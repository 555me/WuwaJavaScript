"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueManipulateInteract = void 0;
const FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GameplayCueHookCommonItem_1 = require("./CommonItem/GameplayCueHookCommonItem"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueManipulateInteract extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.$$o = void 0
    }
    OnInit() {}
    OnTick(e) {}
    OnCreate() {
        var e, t = this.GetTargetPosition();
        t && (e = !(0 < (e = this.CueConfig.Parameters)
                .length) || 0 === Number(e[0]), this.$$o = GameplayCueHookCommonItem_1
            .GameplayCueHookCommonItem.Spawn(this.ActorInternal, FNameUtil_1.FNameUtil.GetDynamicFName(this
                .CueConfig.Socket), t, this.CueConfig.Resources, e))
    }
    OnDestroy() {
        this.$$o && (this.$$o.Destroy(), this.$$o = void 0)
    }
    GetTargetPosition() {
        return this.Isf()
            ?.GetTargetLocation()
            ?.ToUeVector()
    }
    Isf() {
        var e = this.EntityHandle.Entity,
            t = e.GetComponent(73);
        return t || (e.GetComponent(239) ? ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity
            ?.GetComponent(73) : void 0)
    }
}
exports.GameplayCueManipulateInteract = GameplayCueManipulateInteract;
//# sourceMappingURL=GameplayCueManipulateInteract.js.map
