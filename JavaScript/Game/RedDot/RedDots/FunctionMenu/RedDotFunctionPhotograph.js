"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotFunctionPhotograph = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ServerStorageUtil_1 = require("../../../ServerStorage/ServerStorageUtil"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotFunctionPhotograph extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.RedDotFilter, EventDefine_1.EEventName.LocalStorageInitPlayerId]
    }
    OnCheck() {
        return !LocalStorage_1.LocalStorage.HasPlayerId() || (ServerStorageUtil_1.ServerStorageUtil
            .OverrideLocalBooleanToServerBoolean(LocalStorageDefine_1.ELocalStoragePlayerKey.FilterRedPoint,
                Protocol_1.Aki.Protocol.Wjg.Proto_FilterRedPoint), ModelManager_1.ModelManager
            .ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FilterRedPoint)
            .Get() ?? !0)
    }
}
exports.RedDotFunctionPhotograph = RedDotFunctionPhotograph;
//# sourceMappingURL=RedDotFunctionPhotograph.js.map
