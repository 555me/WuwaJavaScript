"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPageActivityEnterPanel = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    RedDotController_1 = require("../../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class TotalTopUpPageActivityEnterPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.Cfe = 0, this.eTt = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController
                ?.SkipToCurrentActivityView()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText],
            [2, UE.UIItem],
            [0, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    async OnBeforeStartAsync() {
        return this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), Promise.resolve()
    }
    OnStart() {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController
        ?.GetSingleActivityData();
        this.Cfe = e?.EndOpenTime ?? 0, RedDotController_1.RedDotController.BindRedDot("CommonActivityPage",
            this.GetItem(2), void 0, e?.Id ?? 0)
    }
    OnAfterHide() {
        RedDotController_1.RedDotController.UnBindGivenUi("CommonActivityPage", this.GetItem(2))
    }
    PlayStartSequence() {
        this.GetActive() && this.SPe?.PlayLevelSequenceByName("Start")
    }
    OnTick() {
        var e;
        this.GetActive() && (e = TimeUtil_1.TimeUtil.GetServerTime(), (e = this.Cfe - e) < 0 ? this.SetActive(!
            1) : (this.SetActive(!0), this.RefreshTime(e)))
    }
    RefreshTime(e) {
        var e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(e),
            t = this.GetText(1);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, "TotalTopUp_1002", e.CountDownText ?? "")
    }
}
exports.TotalTopUpPageActivityEnterPanel = TotalTopUpPageActivityEnterPanel;
//# sourceMappingURL=TotalTopUpPageActivityEnterPanel.js.map
