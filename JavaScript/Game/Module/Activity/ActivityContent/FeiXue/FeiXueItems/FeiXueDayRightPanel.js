"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FeiXueDayRightPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
class FeiXueDayRightPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    async PlaySearchInSequence() {
        await this.SPe.PlaySequenceAsync("Searching_In", new CustomPromise_1.CustomPromise)
    }
    async PlayDoneSequence() {
        await this.SPe.PlaySequenceAsync("Done", new CustomPromise_1.CustomPromise)
    }
    async PlaySearchingLoopSequence() {
        await this.SPe.PlaySequenceAsync("Searching_Loop", new CustomPromise_1.CustomPromise)
    }
    SetPanelItemActive(e) {
        switch (e) {
            case 0:
                this.GetItem(0)
                    ?.SetUIActive(!0), this.GetItem(1)
                    ?.SetUIActive(!1), this.GetSprite(2)
                    ?.SetUIActive(!0), this.GetItem(3)
                    ?.SetUIActive(!1);
                break;
            case 1:
                this.GetItem(0)
                    ?.SetUIActive(!0), this.GetItem(1)
                    ?.SetUIActive(!1), this.GetSprite(2)
                    ?.SetUIActive(!1), this.GetItem(3)
                    ?.SetUIActive(!0);
                break;
            case 2:
                this.GetItem(0)
                    ?.SetUIActive(!1), this.GetItem(1)
                    ?.SetUIActive(!0)
        }
    }
}
exports.FeiXueDayRightPanel = FeiXueDayRightPanel;
//# sourceMappingURL=FeiXueDayRightPanel.js.map
