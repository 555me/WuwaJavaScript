"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ServerStorageController = void 0;
const Protocol_1 = require("../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    Net_1 = require("../../Core/Net/Net"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager");
class ServerStorageController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return Net_1.Net.Register(21211, ServerStorageController.p$g), !0
    }
    static OnClear() {
        return Net_1.Net.UnRegister(21211), !0
    }
    static SendStorageInfoUpdateRequest(e) {
        var r = Protocol_1.Aki.Protocol.Ejg.create();
        r.OUs = e, Net_1.Net.Call(29291, r, e => {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29067)
        })
    }
}(exports.ServerStorageController = ServerStorageController).p$g = e => {
    e && ModelManager_1.ModelManager.ServerStorageModel.InitStorageInfo(e.OUs)
};
//# sourceMappingURL=ServerStorageController.js.map