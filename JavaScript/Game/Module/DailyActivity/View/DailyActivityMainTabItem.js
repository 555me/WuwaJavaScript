"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DailyActivityMainTabItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class DailyActivityMainTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Esc = 1, this.X90 = void 0, this.OnToggleCallBack = void 0, this.kqe = t => {
            1 === t && this.OnToggleCallBack?.(this.Esc)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t, e, i) {
        this.Esc = t.TabType;
        var r = ConfigManager_1.ConfigManager.WeeklyChallengeConfig.GetActivityTabByType(t.TabType);
        r && this.GetText(2)
            .ShowTextNew(r.Tag), this.EUt(e), this.GetItem(3)
            .SetUIActive(t.IsFinished), this.Y90(t.TabType)
    }
    Y90(t) {
        t = 1 === t ? "AdventureDailyActivityTabDaily" : "AdventureDailyActivityTabWeekly";
        this.X90 !== t && (this.W8e(), RedDotController_1.RedDotController.BindRedDot(t, this.GetItem(4)), this
            .X90 = t)
    }
    W8e() {
        void 0 !== this.X90 && (RedDotController_1.RedDotController.UnBindRedDot(this.X90), this.X90 = void 0)
    }
    OnBeforeDestroy() {
        this.W8e()
    }
    GetKey(t, e) {
        return t.TabType
    }
    OnSelected(t) {
        this.EUt(!0)
    }
    OnDeselected(t) {
        this.EUt(!1)
    }
    EUt(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(t)
    }
}
exports.DailyActivityMainTabItem = DailyActivityMainTabItem;
//# sourceMappingURL=DailyActivityMainTabItem.js.map
