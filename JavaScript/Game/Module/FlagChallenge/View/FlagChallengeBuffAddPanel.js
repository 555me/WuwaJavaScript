"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeBuffAddPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    FlagChallengeBuffAddItem_1 = require("./FlagChallengeBuffAddItem");
class FlagChallengeBuffAddPanel extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.ActivityId = void 0, this.ItemLayout = void 0, this.PNo = void 0, this.Qll = () => {
            this.SetActive(!1), this.PNo?.()
        }, this.Bqe = () => new FlagChallengeBuffAddItem_1.FlagChallengeBuffAddItem, this.ActivityId = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UILayoutBase],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UILayoutBase],
            [7, UE.UIItem],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Qll]
        ]
    }
    OnStart() {
        var e = this.GetLayoutBase(1),
            t = this.GetItem(2)
            .GetOwner();
        this.ItemLayout = new GenericLayout_1.GenericLayout(e, this.Bqe, t), this.GetLayoutBase(6)
            .RootUIComp.SetUIActive(!1), this.GetItem(7)
            .SetUIActive(!1)
    }
    OnBeforeShow() {
        this.UpdateView()
    }
    OnBeforeDestroy() {
        this.GetActive() && this.PNo?.()
    }
    UpdateView() {
        this.UpdateTitle(), this.UpdateLvAddDesc(), this.UpdateList()
    }
    UpdateTitle() {
        this.GetText(4)
            .ShowTextNew("Morale_title_22"), this.GetText(8)
            .SetUIActive(!1)
    }
    UpdateList() {
        var e = ModelManager_1.ModelManager.FlagChallengeModel.GetAllRoleAttrAddList(this.ActivityId);
        this.ItemLayout.RefreshByData(e)
    }
    UpdateLvAddDesc() {
        this.GetText(5)
            .SetText(ModelManager_1.ModelManager.FlagChallengeModel.GetAllRoleAttrAddDesc(this.ActivityId))
    }
    SetCloseCallback(e) {
        this.PNo = e
    }
}
exports.FlagChallengeBuffAddPanel = FlagChallengeBuffAddPanel;
//# sourceMappingURL=FlagChallengeBuffAddPanel.js.map
