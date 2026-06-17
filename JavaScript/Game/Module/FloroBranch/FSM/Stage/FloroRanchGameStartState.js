"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchGameStartState = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    FloroRanchStateBase_1 = require("../FloroRanchStateBase");
class FloroRanchGameStartState extends FloroRanchStateBase_1.FloroRanchStateBase {
    OnEnter() {
        UiManager_1.UiManager.OpenView("FloroRanchGamePlayView", void 0, () => {
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsOver ? this.StageFsm.ChangeState(4) :
                this.StageFsm.ChangeState(2)
        })
    }
}
exports.FloroRanchGameStartState = FloroRanchGameStartState;
//# sourceMappingURL=FloroRanchGameStartState.js.map
