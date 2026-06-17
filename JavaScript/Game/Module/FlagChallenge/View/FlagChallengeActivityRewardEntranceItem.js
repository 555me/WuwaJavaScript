"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeActivityRewardEntranceItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class FlagChallengeActivityRewardEntranceItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.LOe = 0, this.g6e = () => {
            ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeTaskView(this.LOe)
        }, this.Ymf = e => {
            e === this.LOe && this.Nqe()
        }, this.LOe = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.g6e]
        ]
    }
    OnStart() {
        RedDotController_1.RedDotController.BindRedDot("RedDotFlagChallengeActivityReward", this.GetItem(2),
            void 0, this.LOe), this.Nqe(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnFlagChallengeTaskUpdate, this.Ymf)
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotFlagChallengeActivityReward", this.GetItem(2),
            this.LOe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFlagChallengeTaskUpdate,
            this.Ymf)
    }
    Nqe() {
        var e = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe);
        this.GetText(3)
            .SetText(e.GetTaskProgressText())
    }
}
exports.FlagChallengeActivityRewardEntranceItem = FlagChallengeActivityRewardEntranceItem;
//# sourceMappingURL=FlagChallengeActivityRewardEntranceItem.js.map
