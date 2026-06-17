"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewcomerJourneyTabItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class NewcomerJourneyTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Config = void 0, this.ActivityData = void 0, this.q8u = void 0, this.nqe =
        () => {
                this.q8u?.(this.Config, this.GridIndex)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    SetActivityData(t) {
        this.ActivityData = t
    }
    Refresh(t, i, s) {
        this.Config = t, this.GridIndex = s, t && this.ActivityData && (s = this.ActivityData.GetChapterIsLock(t
                .Id), this.GetItem(2)
            .SetUIActive(s), s = this.ActivityData.GetChapterHasReward(t.Id), this.GetItem(3)
            .SetUIActive(s), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.Name), s = i ? 1 : 0,
            this.GetExtendToggle(0)
            ?.SetToggleStateForce(s))
    }
    SetBtnClickCallback(t) {
        this.q8u = t
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(1)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(0)
    }
}
exports.NewcomerJourneyTabItem = NewcomerJourneyTabItem;
//# sourceMappingURL=NewcomerJourneyTabItem.js.map
