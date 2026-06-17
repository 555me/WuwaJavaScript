"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonH5Controller = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    CommonH5Data_1 = require("./CommonH5Data"),
    CommonH5SubView_1 = require("./View/CommonH5SubView");
class CommonH5Controller extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.g5c = e => {
                ModelManager_1.ModelManager.CommonH5Model.OnActivityDataNotify(e)
            }, this.HandleOnEnterClick = e => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 27, "打开活动页面（H5）"), e
                    ?.SetCurrentLoginClickState(!0), this.mIi(e)
            }
        }
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            return "UiItem_H5Main"
        }
        OnCreateActivityData(e) {
            return CommonH5Controller.ActivityId = e.s5n, new CommonH5Data_1.CommonH5Data
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        OnCreateSubPageComponent(e) {
            return new CommonH5SubView_1.CommonH5SubView
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(16253, this.g5c)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(16253)
        }
        yuf() {
            var e = new Protocol_1.Aki.Protocol.d4f;
            Net_1.Net.Call(17923, e, e => {})
        }
        mIi(t) {
            if (void 0 !== t) {
                let e = t.GetRootUrl();
                void 0 === e ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Activity", 27, "无法获取根链接") : (e =
                    PublicUtil_1.PublicUtil.GetExternalUrl(e, 3), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Activity", 27, "打开外部链接", ["url", e]), void 0 !== e && (ModelManager_1.ModelManager
                        .CommonH5Model.SaveClickRedDotState(), this.yuf(), EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.RefreshCommonH5ActivityRedDot), EventSystem_1.EventSystem
                        .Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id), ControllerHolder_1
                        .ControllerHolder.KuroSdkController.CanUseSdk() ? (e = PublicUtil_1.PublicUtil
                            .GetExtendExternalUrl(e, !0), ControllerHolder_1.ControllerHolder.KuroSdkController
                            .OpenWebView("", e, !0, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity",
                                27, "打开外部链接【带sdk，内部】", ["url", e])) : (e = PublicUtil_1.PublicUtil
                            .GetExtendExternalUrl(e, !1), ControllerHolder_1.ControllerHolder.KuroSdkController
                            .OpenExternalUrl(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 27,
                                "打开外部链接【不带sdk，外部】", ["url", e]))))
            }
        }
    }(exports.CommonH5Controller = CommonH5Controller)
    .ActivityId = 0;
//# sourceMappingURL=CommonH5Controller.js.map
