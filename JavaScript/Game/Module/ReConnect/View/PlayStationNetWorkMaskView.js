"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlayStationNetWorkMaskView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Platform_1 = require("../../../../Launcher/Platform/Platform"),
    PlatformSdkManagerNew_1 = require("../../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ReconnectDefine_1 = require("../ReconnectDefine"),
    RETRYMAXCOUNT = 15,
    CHECKGAP = 1e3;
class PlayStationNetWorkMaskView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Hso = 0, this.Vso = 0, this.oUe = 0, this.rbt = 0, this.M0d = CHECKGAP, this
            .E0d = 0, this.I0d = !0, this.T0d = () => {
                this.CloseMe()
            }, this.b0d = () => {
                this.I0d = !1, this.Xso()
            }, this.jso = () => {
                ControllerHolder_1.ControllerHolder.ReConnectController.Logout(ReconnectDefine_1.ELogoutReason
                    .PsnUnAvailable)
            }, this.Wso = () => {
                this.E0d = 0, this.I0d = !0, this.$so()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UISprite]
        ]
    }
    OnStart() {
        this.oUe = 0, this.Vso = 0;
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("network_mask_time");
        this.rbt = e, this.GetItem(0)
            .SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.$so()
    }
    $so() {
        this.Hso && (ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseNetWorkConfirmBoxView(this
            .Hso), this.Hso = void 0)
    }
    OnTick(e) {
        this.I0d && (this.R0d(e), this.Yso(e), this.w0d(e))
    }
    w0d(e) {
        this.M0d += e, this.M0d > CHECKGAP && (this.M0d = 0, this.L0d() ? this.T0d() : (this.E0d++, this.E0d >
            RETRYMAXCOUNT && this.b0d()))
    }
    Xso() {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(364);
        e.FunctionMap.set(0, this.Wso), e.FunctionMap.set(1, this.jso), e.FunctionMap.set(2, this.Wso), e
            .IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController
            .ShowNetWorkConfirmBoxView(e, (e, i) => {
                this.Hso = i
            })
    }
    R0d(e) {
        this.oUe += e, this.oUe > CHECKGAP && (this.oUe -= CHECKGAP, this.GetText(1)
            .IsUIActiveSelf()) && (this.Vso++, this.Vso >= ReconnectDefine_1.ellipsis.length && (this.Vso =
            0), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(1), "ReconnectingInfo", ReconnectDefine_1
            .ellipsis[this.Vso]))
    }
    Yso(e) {
        this.rbt < 0 || (this.rbt -= e, this.rbt < 0 && this.GetItem(0)
            .SetUIActive(!0))
    }
    L0d() {
        return !(!Platform_1.Platform.IsPs5Platform() || !PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .IsPlatformNetworkReachable())
    }
}
exports.PlayStationNetWorkMaskView = PlayStationNetWorkMaskView;
//# sourceMappingURL=PlayStationNetWorkMaskView.js.map
