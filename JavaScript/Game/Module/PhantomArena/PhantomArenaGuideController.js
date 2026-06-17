"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaGuideController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../Activity/ActivityControllerBase"),
    PhantomArenaGuideActivityData_1 = require("./PhantomArenaGuideActivityData"),
    PhantomArenaGuideSubView_1 = require("./Prepare/Entrance/PhantomArenaGuideSubView");
class PhantomArenaGuideController extends ActivityControllerBase_1.ActivityControllerBase {
    OnOpenView(e) {
        throw new Error("Method not implemented.")
    }
    OnGetActivityResource(e) {
        return "UiItem_SoundRemnantArenaMainNew"
    }
    OnCreateSubPageComponent(e) {
        return new PhantomArenaGuideSubView_1.PhantomArenaGuideSubView
    }
    OnCreateActivityData(e) {
        return new PhantomArenaGuideActivityData_1.PhantomArenaGuideActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        throw new Error("Method not implemented.")
    }
    static RequestReward(t) {
        var e = new Protocol_1.Aki.Protocol.XWm;
        Net_1.Net.Call(23736, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21965) : ModelManager_1
                .ModelManager.ActivityModel.GetActivityById(t)
                ?.UpdateReceiveState(!0))
        })
    }
}
exports.PhantomArenaGuideController = PhantomArenaGuideController;
//# sourceMappingURL=PhantomArenaGuideController.js.map
