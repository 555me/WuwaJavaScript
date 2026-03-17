"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotFunctionPhotograph = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ServerStorageUtil_1 = require("../../../ServerStorage/ServerStorageUtil"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotFunctionPhotograph extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.RedDotFilter]
    }
    OnCheck() {
        return ServerStorageUtil_1.ServerStorageUtil.OverrideLocalBooleanToServerBoolean(LocalStorageDefine_1.ELocalStoragePlayerKey.FilterRedPoint, 21), ModelManager_1.ModelManager.ServerStorageModel.Get(21).Get() ?? !0
    }
}
exports.RedDotFunctionPhotograph = RedDotFunctionPhotograph;
//# sourceMappingURL=RedDotFunctionPhotograph.js.map