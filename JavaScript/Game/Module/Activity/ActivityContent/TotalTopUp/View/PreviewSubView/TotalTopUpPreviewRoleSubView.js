"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPreviewRoleSubView = void 0;
const UE = require("ue"),
    ItemController_1 = require("../../../../../Item/ItemController"),
    RoleController_1 = require("../../../../../RoleUi/RoleController"),
    TotalTopUpPreviewSubViewBase_1 = require("./TotalTopUpPreviewSubViewBase");
class TotalTopUpPreviewRoleSubView extends TotalTopUpPreviewSubViewBase_1.TotalTopUpPreviewSubViewBase {
    constructor() {
        super(...arguments), this.mkg = [], this.fkg = 0, this.gkg = () => {
            ItemController_1.ItemController.OpenItemTipsByItemId(this.fkg, !1)
        }, this.Ckg = () => {
            RoleController_1.RoleController.OpenRoleMainView(1, 0, this.mkg)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.gkg],
            [1, this.Ckg]
        ]
    }
    ShowPreview(e) {
        e && e.RewardData?.TotalTopUpRolePackageData && (e = e.RewardData.TotalTopUpRolePackageData, this.mkg = [...e.RoleTrialIdList], this.fkg = e.ItemId)
    }
}
exports.TotalTopUpPreviewRoleSubView = TotalTopUpPreviewRoleSubView;
//# sourceMappingURL=TotalTopUpPreviewRoleSubView.js.map