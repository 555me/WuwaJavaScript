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
        super(...arguments), this.fkg = [], this.gkg = 0, this.Ckg = () => {
            ItemController_1.ItemController.OpenItemTipsByItemId(this.gkg, !1)
        }, this.pkg = () => {
            RoleController_1.RoleController.OpenRoleMainView(1, 0, this.fkg)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.Ckg],
            [1, this.pkg]
        ]
    }
    ShowPreview(e) {
        e && e.RewardData?.TotalTopUpRolePackageData && (e = e.RewardData.TotalTopUpRolePackageData, this
            .fkg = [...e.RoleTrialIdList], this.gkg = e.ItemId)
    }
}
exports.TotalTopUpPreviewRoleSubView = TotalTopUpPreviewRoleSubView;
//# sourceMappingURL=TotalTopUpPreviewRoleSubView.js.map
