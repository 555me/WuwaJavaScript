"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotPhotoSetup = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotPhotoSetup extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.RedDotPhotoSetup, EventDefine_1.EEventName.OnServerStorageInfoInited]
    }
    OnGetParentName() {
        return "FunctionPhotograph"
    }
    OnCheck() {
        var e = ConfigManager_1.ConfigManager.PhotographConfig?.GetAllPhotoSetupConfig();
        if (e && 0 !== e.length) {
            var o = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_Photography);
            for (const r of e)
                if (r.IsShowRedDot && !o.Has(r.Id)) return !0
        }
        return !1
    }
}
exports.RedDotPhotoSetup = RedDotPhotoSetup;
//# sourceMappingURL=RedDotPhotoSetup.js.map
