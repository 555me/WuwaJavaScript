"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineDialogueItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class QuestMultiLineDialogueItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite]
        ]
    }
    RefreshDialogue(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.OnGoingDesc)
    }
    SetDialogueActive(e) {
        this.SetUiActive(e)
    }
}
exports.QuestMultiLineDialogueItem = QuestMultiLineDialogueItem;
//# sourceMappingURL=QuestMultiLineDialogueItem.js.map
