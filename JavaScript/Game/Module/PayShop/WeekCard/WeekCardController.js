"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeekCardController = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../Core/Net/Net"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
class WeekCardController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return !0
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(23775, this.hLg)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(23775)
    }
    static async RequestWeekCardInfo(e) {
        var r = Protocol_1.Aki.Protocol.skf.create(),
            e = (r._kf = e, await Net_1.Net.CallAsync(17921, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 28747) && (ModelManager_1.ModelManager.WeekCardModel.SetWeekCardInfo(e.OUs), !0)
    }
    static async RequestWeekCardReward(e) {
        var r = Protocol_1.Aki.Protocol.hkf.create(),
            e = (r.dkf = e, await Net_1.Net.CallAsync(16212, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27919)
    }
}(exports.WeekCardController = WeekCardController).hLg = e => {
    ModelManager_1.ModelManager.WeekCardModel.SetWeekCardInfo(e.OUs)
};
//# sourceMappingURL=WeekCardController.js.map