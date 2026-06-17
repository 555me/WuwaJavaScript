"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonConfirmBoxAction = void 0;
const ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    InteractConfirmActionBase_1 = require("../InteractConfirmActionBase");
class CommonConfirmBoxAction extends InteractConfirmActionBase_1.InteractConfirmBoxActionBase {
    ConfigConfirmBoxData() {
        var o = this.Context.Option.ConfirmBox.Type;
        if (o && "Id" in o) return (o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(o.Id))
            .FunctionMap.set(1, () => {
                this.ExecuteFinish(!1)
            }), o.FunctionMap.set(2, () => {
                this.ExecuteFinish(!0)
            }), o
    }
}
exports.CommonConfirmBoxAction = CommonConfirmBoxAction;
//# sourceMappingURL=CommonConfirmBoxAction.js.map
