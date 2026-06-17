"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewSoundSuitDropDownTitle = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    TitleItemBase_1 = require("../../Common/DropDown/Item/TitleItemBase"),
    VisionFetterSuitItem_1 = require("../../Phantom/Vision/View/VisionFetterSuitItem");
class NewSoundSuitDropDownTitle extends TitleItemBase_1.TitleItemBase {
    constructor() {
        super(...arguments), this.bxt = void 0, this.hI0 = !1
    }
    SetWeaponMode(e) {
        this.hI0 = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UITexture]
        ]
    }
    ShowTemp(t, e) {
        if (this.hI0) {
            this.GetItem(1)
                ?.SetUIActive(!1);
            var i = this.GetTexture(2);
            i?.SetUIActive(!0);
            let e = "";
            0 < t ? (n = ConfigManager_1.ConfigManager.MappingConfig.GetWeaponConfList()
                    ?.find(e => e.Value === t)) && (o = ConfigManager_1.ConfigManager.UiResourceConfig
                    .GetResourcePath(n.Icon), this.SetTextureShowUntilLoaded(o, i), e = ConfigManager_1
                    .ConfigManager.MappingConfig.GetWeaponConfComment(n.Comment)) : (i?.SetUIActive(!1), e =
                    MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                    "Text_FilterTextAllVisionFetter_Text") ?? ""), this.GetText(0)
                .SetText(e)
        } else {
            this.GetTexture(2)
                ?.SetUIActive(!1), this.bxt || (this.bxt = new VisionFetterSuitItem_1.VisionFetterSuitItem(this
                        .GetItem(1)), this.bxt.Init()
                    .finally(() => {}));
            var n, o = t;
            let e = "";
            e = 0 < t ? (n = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t),
                    MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n.FetterGroupName) ?? "") :
                MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_FilterTextAllVisionFetter_Text") ??
                "", this.GetText(0)
                .SetText(e);
            i = o ? ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(o) : void 0;
            this.bxt.Update(i), this.bxt.SetActive(!0)
        }
    }
    OnBeforeDestroy() {
        this.bxt?.Destroy()
    }
}
exports.NewSoundSuitDropDownTitle = NewSoundSuitDropDownTitle;
//# sourceMappingURL=NewSoundSuitDropDownTitle.js.map
