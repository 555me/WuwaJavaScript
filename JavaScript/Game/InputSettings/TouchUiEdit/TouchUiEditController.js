"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TouchUiEditController = void 0;
const ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    CommonTouchUiEditContainer_1 = require("./Common/CommonTouchUiEditContainer"),
    CommonTouchUiEditDataFacade_1 = require("./Common/CommonTouchUiEditDataFacade"),
    CommonTouchUiEditItem_1 = require("./Common/CommonTouchUiEditItem"),
    TouchUiEditProxy_1 = require("./TouchUiEditProxy"),
    GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
class TouchUiEditController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            this.G$u(CommonTouchUiEditDataFacade_1.CommonTouchUiEditDataFacade);
            for (var [, e] of this.F$u) e.Init();
            return !0
        }
        static OnClear() {
            for (var [, e] of this.F$u) e.Clear();
            return this.F$u.clear(), !0
        }
        static G$u(e) {
            var t = new e;
            this.F$u.set(e.name, t)
        }
        static GetDataFacade(e) {
            return this.F$u.get(e.name)
        }
        static OpenCommonTouchUiEditView(e) {
            var t = new CommonTouchUiEditContainer_1.CommonTouchUiEditContainer,
                i = this.GetDataFacade(CommonTouchUiEditDataFacade_1.CommonTouchUiEditDataFacade);
            i && (i.SetGroup(e), e = new TouchUiEditProxy_1.TouchUiEditProxy(t, i, (e, t) =>
                new CommonTouchUiEditItem_1.CommonTouchUiEditItem(e, t)), UiManager_1.UiManager.OpenView(
                "CommonTouchUiEditView", e))
        }
        static CreateProxyForFunction(t) {
            if (t === GameSettingsDefine_1.EFunction.MotorMobileButtonCustom) {
                let e = 2;
                t = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                    .MotorMobileButtonLayout), t = (void 0 !== t && 0 === t && (e = 3), this.Ucf(e));
                return t
            }
        }
        static Ucf(e) {
            var t = new CommonTouchUiEditContainer_1.CommonTouchUiEditContainer,
                i = this.GetDataFacade(CommonTouchUiEditDataFacade_1.CommonTouchUiEditDataFacade);
            if (i) return i.SetGroup(e), new TouchUiEditProxy_1.TouchUiEditProxy(t, i, (e, t) =>
                new CommonTouchUiEditItem_1.CommonTouchUiEditItem(e, t))
        }
    }(exports.TouchUiEditController = TouchUiEditController)
    .F$u = new Map;
//# sourceMappingURL=TouchUiEditController.js.map
