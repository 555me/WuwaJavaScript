"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRecoveryDirectionalFusionItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class VisionRecoveryDirectionalFusionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.nqe = () => {
            UiManager_1.UiManager.IsViewOpen("VisionDirectionalFusionSelectTargetView") || UiManager_1
                .UiManager.OpenView("VisionDirectionalFusionSelectTargetView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    RefreshItem() {
        var e, i = this.GetTexture(2),
            r = this.GetText(3),
            a = ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTargetFetterGroup;
        a ? (a = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(a)) && "" !== (e = a
            .AimModelElementPath) && 0 !== e.length && (r.SetUIActive(!0), LguiUtil_1.LguiUtil
            .SetLocalTextNew(r, a.FetterGroupName), this.SetTextureByPath(e, i)) : (a = ConfigManager_1
            .ConfigManager.UiResourceConfig.GetResourcePath("T_IconElementAttriNone"), this
            .SetTextureByPath(a, i), r.SetUIActive(!1))
    }
}
exports.VisionRecoveryDirectionalFusionItem = VisionRecoveryDirectionalFusionItem;
//# sourceMappingURL=VisionRecoveryDirectionalFusionItem.js.map
