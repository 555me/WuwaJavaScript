"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractListItemSkillTagPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class PhantomInteractListItemSkillTagPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    Refresh(s) {
        var t = 0 !== s;
        if (this.RootItem?.SetUIActive(t), t) {
            let e = void 0;
            e = 1 === s ? "/Game/Aki/UI/UIResources/Common/Atlas/SP_ItemVision.SP_ItemVision" :
                "/Game/Aki/UI/UIResources/Common/Atlas/SP_ItemVisionB.SP_ItemVisionB";
            t = this.GetSprite(0);
            this.SetSpriteByPath(e, t, !1)
        }
    }
}
exports.PhantomInteractListItemSkillTagPanel = PhantomInteractListItemSkillTagPanel;
//# sourceMappingURL=PhantomInteractListItemSkillTagPanel.js.map
