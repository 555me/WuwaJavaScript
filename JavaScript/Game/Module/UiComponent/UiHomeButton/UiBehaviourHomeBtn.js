"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiBehaviourHomeBtn = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class UiBehaviourHomeBtn {
    constructor() {
        this.Lto = void 0
    }
    SetViewInfo(t) {
        this.Lto = t
    }
    OnAfterUiStart() {
        this.Lto && ControllerHolder_1.ControllerHolder.HomeBtnController.CreateHomeBtnFromView(this.Lto)
    }
    OnBeforeDestroy() {
        this.Lto && this.Lto.Info && ControllerHolder_1.ControllerHolder.HomeBtnController.RemoveExtraCallback(this
            .Lto.Info.Name)
    }
    AddExtraAsyncCallback(t) {
        this.Lto && this.Lto.Info && ControllerHolder_1.ControllerHolder.HomeBtnController.AddExtraAsyncCallback(
            this.Lto.Info.Name, t)
    }
    AddExtraCallback(t) {
        this.Lto && this.Lto.Info && ControllerHolder_1.ControllerHolder.HomeBtnController.AddExtraCallback(this.Lto
            .Info.Name, t)
    }
}
exports.UiBehaviourHomeBtn = UiBehaviourHomeBtn;
//# sourceMappingURL=UiBehaviourHomeBtn.js.map
