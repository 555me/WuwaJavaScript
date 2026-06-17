"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridPhantomSpecialSkillComponent = void 0;
const UE = require("ue"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridPhantomSpecialSkillComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    GetResourceId() {
        return "UiItem_VisionTag"
    }
    OnRefresh(i) {
        var t = 0 !== i;
        if (this.SetActive(t), t) {
            let e = void 0;
            e = 1 === i ? "/Game/Aki/UI/UIResources/Common/Atlas/SP_ItemVision.SP_ItemVision" :
                "/Game/Aki/UI/UIResources/Common/Atlas/SP_ItemVisionB.SP_ItemVisionB";
            t = this.GetSprite(0);
            this.SetSpriteByPath(e, t, !1)
        }
    }
}
exports.MediumItemGridPhantomSpecialSkillComponent = MediumItemGridPhantomSpecialSkillComponent;
//# sourceMappingURL=MediumItemGridPhantomSpecialSkillComponent.js.map
