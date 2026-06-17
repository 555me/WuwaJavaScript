"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemInfrBuildSuccessView = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    InfrastructureController_1 = require("../../../Module/Infrastructure/InfrastructureController"),
    UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemInfrBuildSuccessView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, r) {
        var t, e = e.InfrActivityBuildStage;
        let o = void 0;
        return void 0 !== (o = "Infrastructure" === e.Type ? (t = {
            NeedFocusBuildQuest: !1,
            NeedPlayBuildSuccessSeq: !0,
            SettleInfo: {
                DeliveryType: Protocol_1.Aki.Protocol.a4m.Proto_Observatory,
                RoadId: e.Stage
            }
        }, await InfrastructureController_1.InfrastructureController.OpenInfrastructureMainView(t)) : (
            t = {
                DeliveryType: Protocol_1.Aki.Protocol.a4m.Proto_Road,
                RoadId: e.Id,
                NeedPlayFinishSeq: !0
            }, await UiManager_1.UiManager.OpenViewAsync("InfrRoadNetworkMainView", t)))
    }
    GetViewName(e) {
        return "Infrastructure" === e.InfrActivityBuildStage.Type ? "InfrastructureMainView" :
            "InfrRoadNetworkMainView"
    }
}
exports.OpenSystemInfrBuildSuccessView = OpenSystemInfrBuildSuccessView;
//# sourceMappingURL=OpenSystemInfrBuildSuccessView.js.map
