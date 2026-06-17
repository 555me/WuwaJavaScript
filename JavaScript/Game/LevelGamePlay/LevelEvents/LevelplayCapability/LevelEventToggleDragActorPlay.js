"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventToggleDragActorPlay = void 0;
const IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    LevelGeneralBase_1 = require("../../LevelGeneralBase");
class LevelEventToggleDragActorPlay extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, r) {
        switch (e.Config.Type) {
            case IAction_1.EToggleDragActorPlayType.Enable:
                ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.EnableDragActorPlay(e
                    .Config);
                break;
            case IAction_1.EToggleDragActorPlayType.Disable:
                ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.DisableDragActorPlay()
        }
    }
}
exports.LevelEventToggleDragActorPlay = LevelEventToggleDragActorPlay;
//# sourceMappingURL=LevelEventToggleDragActorPlay.js.map
