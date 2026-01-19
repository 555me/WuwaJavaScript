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
    TouchUiEditProxy_1 = require("./TouchUiEditProxy");
class TouchUiEditController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        this.G$u(CommonTouchUiEditDataFacade_1.CommonTouchUiEditDataFacade);
        for (var [, o] of this.F$u) o.Init();
        return !0
    }
    static OnClear() {
        for (var [, o] of this.F$u) o.Clear();
        return this.F$u.clear(), !0
    }
    static G$u(o) {
        var t = new o;
        this.F$u.set(o.name, t)
    }
    static GetDataFacade(o) {
        return this.F$u.get(o.name)
    }
    static OpenCommonTouchUiEditView(o) {
        var t = new CommonTouchUiEditContainer_1.CommonTouchUiEditContainer,
            e = this.GetDataFacade(CommonTouchUiEditDataFacade_1.CommonTouchUiEditDataFacade);
        e && (e.SetGroup(o), o = new TouchUiEditProxy_1.TouchUiEditProxy(t, e, (o, t) => new CommonTouchUiEditItem_1.CommonTouchUiEditItem(o, t)), UiManager_1.UiManager.OpenView("CommonTouchUiEditView", o))
    }
    static CreateProxyForFunction(o) {
        if (o === GameSettingsDefine_1.EFunction.MotorMobileButtonCustom) return this.s_f(2)
    }
    static s_f(o) {
        var t = new CommonTouchUiEditContainer_1.CommonTouchUiEditContainer,
            e = this.GetDataFacade(CommonTouchUiEditDataFacade_1.CommonTouchUiEditDataFacade);
        if (e) return e.SetGroup(o), new TouchUiEditProxy_1.TouchUiEditProxy(t, e, (o, t) => new CommonTouchUiEditItem_1.CommonTouchUiEditItem(o, t))
    }
}(exports.TouchUiEditController = TouchUiEditController).F$u = new Map;
//# sourceMappingURL=TouchUiEditController.js.map