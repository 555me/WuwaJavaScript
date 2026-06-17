"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewPlayerSupportStartupView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    SplashScreenController_1 = require("../../../../SplashScreen/SplashScreenController"),
    ActivityController_1 = require("../../../ActivityController"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class ActivityNewPlayerSupportStartupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.AMo = () => {
            this.iJf()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.AMo]
        ]
    }
    OnBeforeShow() {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController
            .ActivityData;
        SplashScreenController_1.SplashScreenController.FinishCurTask(6), e.RecordActivityFirstShow(), e
            .AlreadyStartView = !0
    }
    iJf() {
        this.CloseMe();
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController
            .ActivityData.Id;
        0 !== e && ActivityController_1.ActivityController.OpenActivityById(e)
    }
}
exports.ActivityNewPlayerSupportStartupView = ActivityNewPlayerSupportStartupView;
//# sourceMappingURL=ActivityNewPlayerSupportStartupView.js.map
