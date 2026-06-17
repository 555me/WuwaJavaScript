"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleConditionItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
class MotorcycleConditionItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.$3e = () => {
            this.Pe?.AccessId ? 3 === this.Pe.AccessType ? ControllerHolder_1.ControllerHolder
                .HelpController.OpenHelpById(this.Pe?.AccessId) : (SkipTaskManager_1.SkipTaskManager
                    .RunByConfigId(this.Pe.AccessId), UiManager_1.UiManager.CloseView(
                        "MotorcycleConditionView")) : this.Pe?.RecommendQuestId && (UiManager_1.UiManager
                    .OpenView("QuestView", this.Pe?.RecommendQuestId), UiManager_1.UiManager.CloseView(
                        "MotorcycleConditionView"))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.$3e],
            [8, this.$3e]
        ]
    }
    Refresh(i, t, r) {
        var e = 1 === (this.Pe = i)
            .AccessType,
            s = 3 === i.AccessType,
            o = this.GetText(4);
        StringUtils_1.StringUtils.IsEmpty(i.ConditionTextId) ? o.SetText("") : o.ShowTextNew(i.ConditionTextId),
            this.GetItem(1)
            .SetUIActive(e), this.GetItem(2)
            .SetUIActive(!e), this.GetItem(3)
            .SetUIActive(!0), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(7)
            .SetUIActive(!1), this.GetButton(5)
            .RootUIComp.SetUIActive(!s), this.GetButton(8)
            .RootUIComp.SetUIActive(s)
    }
}
exports.MotorcycleConditionItem = MotorcycleConditionItem;
//# sourceMappingURL=MotorcycleConditionItem.js.map
