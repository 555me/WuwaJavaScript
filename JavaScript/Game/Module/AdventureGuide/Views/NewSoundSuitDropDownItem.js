"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewSoundSuitDropDownItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    DropDownItemBase_1 = require("../../Common/DropDown/Item/DropDownItemBase"),
    VisionFetterSuitItem_1 = require("../../Phantom/Vision/View/VisionFetterSuitItem");
class NewSoundSuitDropDownItem extends DropDownItemBase_1.DropDownItemBase {
    constructor() {
        super(...arguments), this.bxt = void 0, this.hI0 = !1
    }
    SetWeaponMode(e) {
        this.hI0 = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UITexture]
        ], this.BtnBindInfo = []
    }
    OnStart() {
        this.GetItem(4)
            .SetUIActive(!1), this.GetText(3)
            .SetUIActive(!1)
    }
    GetDropDownToggle() {
        return this.GetExtendToggle(0)
    }
    OnShowDropDownItemBase(t) {
        if (this.hI0) {
            this.GetItem(2)
                ?.SetUIActive(!1);
            var i = this.GetTexture(5);
            i?.SetUIActive(!0);
            let e = "";
            0 < t ? (o = ConfigManager_1.ConfigManager.MappingConfig.GetWeaponConfList()
                    ?.find(e => e.Value === t)) && (n = ConfigManager_1.ConfigManager.UiResourceConfig
                    .GetResourcePath(o.Icon), this.SetTextureShowUntilLoaded(n, i), e = ConfigManager_1
                    .ConfigManager.MappingConfig.GetWeaponConfComment(o.Comment) ?? "") : (i?.SetUIActive(!1),
                    e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                        "Text_FilterTextAllVisionFetter_Text") ?? ""), this.GetText(1)
                .SetText(e)
        } else {
            this.GetTexture(5)
                ?.SetUIActive(!1), this.bxt = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(2)),
                this.bxt.Init();
            var o, n = t;
            let e = "";
            e = 0 < t ? (o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t),
                    MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o.FetterGroupName) ?? "") :
                MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_FilterTextAllVisionFetter_Text") ??
                "", this.GetText(1)
                .SetText(e);
            i = n ? ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(n) : void 0;
            this.bxt.Update(i), this.bxt.SetActive(!0)
        }
    }
    OnBeforeDestroy() {
        this.bxt?.Destroy()
    }
}
exports.NewSoundSuitDropDownItem = NewSoundSuitDropDownItem;
//# sourceMappingURL=NewSoundSuitDropDownItem.js.map
