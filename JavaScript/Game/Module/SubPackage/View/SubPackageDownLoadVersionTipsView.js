"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubPackageDownLoadVersionTipsView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    SubPackageDefine_1 = require("../SubPackageDefine"),
    BG_ITEM_OFFSETX = 45,
    BG_ITEM_OFFSETZ = 20;
class SubPackageDownLoadVersionTipsView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.FKm = new UE.VectorDouble, this.aRo = () => {
            this.SetUiActive(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.aRo]
        ]
    }
    RefreshItem(e, i) {
        e = ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadVersionByVersion(e);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.HelpTitle), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(3), e.HelpDesc), this.FKm.X = i.X + BG_ITEM_OFFSETX, this.FKm.Z =
            i.Z + BG_ITEM_OFFSETZ, this.GetItem(1)
            .D_K2_SetWorldLocation(this.FKm, !1, void 0, !1))
    }
    RefreshItemByClearType(e, i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "SubPackageClearTipsTitle_TipsTitle_" +
                SubPackageDefine_1.clearTypeToTipsNumber[e]), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                3), "SubPackageClearTipsTitle_TipsDes_" + SubPackageDefine_1.clearTypeToTipsNumber[e]), this.FKm
            .X = i.X + BG_ITEM_OFFSETX, this.FKm.Z = i.Z + BG_ITEM_OFFSETZ, this.GetItem(1)
            .D_K2_SetWorldLocation(this.FKm, !1, void 0, !1)
    }
}
exports.SubPackageDownLoadVersionTipsView = SubPackageDownLoadVersionTipsView;
//# sourceMappingURL=SubPackageDownLoadVersionTipsView.js.map
