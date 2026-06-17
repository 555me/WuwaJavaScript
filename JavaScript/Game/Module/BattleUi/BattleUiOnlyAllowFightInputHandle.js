"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleUiOnlyAllowFightInputHandle = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    hideBattleUiChildren = [0, 1, 2, 3, 4, 5, 6, 7, 8, 19, 22, 23, 25];
class BattleUiOnlyAllowFightInputHandle {
    constructor() {
        this.vq = !1
    }
    SetEnable(e) {
        this.vq !== e && (this.vq = e, ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(
                13, hideBattleUiChildren, !e), ControllerHolder_1.ControllerHolder.InputDistributeController
            .RefreshInputTag())
    }
    GetEnable() {
        return this.vq
    }
}
exports.BattleUiOnlyAllowFightInputHandle = BattleUiOnlyAllowFightInputHandle;
//# sourceMappingURL=BattleUiOnlyAllowFightInputHandle.js.map
