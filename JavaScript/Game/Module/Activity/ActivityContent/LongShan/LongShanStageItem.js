"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LongShanStageItem = void 0;
const UE = require("ue"),
    LongShanStageById_1 = require("../../../../../Core/Define/ConfigQuery/LongShanStageById"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class LongShanStageItem extends UiPanelBase_1.UiPanelBase {
    constructor(e, t) {
        super(), this.xOe = 0, this.CNe = void 0, this.OnClickStageDetail = void 0, this.qNn = () => {
            this.OnClickStageDetail?.(this.xOe)
        }, this.CNe = e, this.xOe = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.qNn]
        ]
    }
    OnStart() {
        this.RefreshState()
    }
    RefreshState() {
        var e = LongShanStageById_1.configLongShanStageById.GetConfig(this.xOe),
            t = this.CNe.GetStageInfoById(this.xOe),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Title), void 0 === t),
            i = (this.GetItem(5)
                .SetUIActive(i), this.GetItem(8)
                .SetUIActive(!i), this.CNe.GetProgress(this.xOe));
        this.GetItem(4)
            .SetUIActive(100 === i), t || (t = LevelGeneralCommons_1.LevelGeneralCommons
                .GetConditionGroupHintText(e.OpenConditionId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                    6), t)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3),
                "LongShanStage_ProgressPercentage02", i), this.GetItem(7)
            .SetUIActive(this.CNe.CheckStageRed(this.xOe))
    }
    SetButtonInteractive(e) {
        this.GetButton(0)
            ?.SetSelfInteractive(e)
    }
    GetLongShanButton() {
        return this.GetButton(0)
            .RootUIComp
    }
}
exports.LongShanStageItem = LongShanStageItem;
//# sourceMappingURL=LongShanStageItem.js.map
