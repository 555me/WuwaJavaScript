"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityTrapDefenseRewardBtn = void 0;
const UE = require("ue"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class ActivityTrapDefenseRewardBtn extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.RedDotName = void 0, this.OnClickBtnCallback = void 0, this.OnClickBtnSelf =
        () => {
            this.OnClickBtnCallback?.()
        }
    }
    async Init(t) {
        await this.CreateThenShowByActorAsync(t.GetOwner())
    }
    OnBeforeCreate() {}
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnClickBtnSelf]
        ]
    }
    OnStart() {
        this.SetRedDotVisible(!1)
    }
    OnBeforeShow() {}
    OnBeforeDestroy() {
        this.UnBindRedDot()
    }
    SetEnableClick(t) {
        this.GetBtn()
            .SetSelfInteractive(t)
    }
    SetRedDotVisible(t) {
        this.GetRedDotItem()
            .SetUIActive(t)
    }
    BindRedDot(t, e = 0) {
        this.UnBindRedDot(), this.RedDotName = t, this.RedDotName && RedDotController_1.RedDotController
            .BindRedDot(t, this.GetRedDotItem(), void 0, e)
    }
    BindGivenUid(t, e) {
        this.RedDotName = t, this.RedDotName && RedDotController_1.RedDotController.BindRedDot(t, this
            .GetRedDotItem(), void 0, e)
    }
    UnBindGivenUid(t) {
        this.RedDotName && RedDotController_1.RedDotController.UnBindGivenUi(this.RedDotName, this
            .GetRedDotItem(), t)
    }
    UnBindRedDot() {
        this.RedDotName && (RedDotController_1.RedDotController.UnBindRedDot(this.RedDotName), this.RedDotName =
            void 0)
    }
    GetBtn() {
        return this.GetButton(0)
    }
    GetRedDotItem() {
        return this.GetItem(3)
    }
    GetTitleText() {
        return this.GetText(1)
    }
    GetProgressText() {
        return this.GetText(2)
    }
}
exports.ActivityTrapDefenseRewardBtn = ActivityTrapDefenseRewardBtn;
//# sourceMappingURL=ActivityTrapDefenseRewardBtn.js.map
