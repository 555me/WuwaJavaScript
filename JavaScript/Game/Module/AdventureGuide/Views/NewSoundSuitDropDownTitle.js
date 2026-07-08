"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeaponTitleItem = exports.SuitTitleItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../Manager/ConfigManager");
TitleItemBase_1 = require("../../Common/DropDown/Item/TitleItemBase");
VisionFetterSuitItem_1 = require("../../Phantom/Vision/View/VisionFetterSuitItem");
class SuitTitleItem extends TitleItemBase_1.TitleItemBase
{
    constructor()
    {
        super(...arguments);
        this.bxt = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem]]
    }
    ShowTemp(e, t)
    {
        this.bxt || (this.bxt = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(1)); this.bxt.Init().finally(() =>
        {}));
        var i = e;
        let n = "";
        n = 0 < e ? (e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e), MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.FetterGroupName) ?? "") : MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_FilterTextAllVisionFetter_Text") ?? "";
        this.GetText(0).SetText(n);
        e = i ? ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(i) : void 0;
        this.bxt.Update(e);
        this.bxt.SetActive(!0)
    }
    OnBeforeDestroy()
    {
        this.bxt?.Destroy()
    }
}
exports.SuitTitleItem = SuitTitleItem;
class WeaponTitleItem extends TitleItemBase_1.TitleItemBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITextureTransitionComponent]]
    }
    ShowTemp(t, e)
    {
        var i;
        n = this.GetUiTextureTransitionComponent(1);
        let o = "";
        0 < t ? (i = ConfigManager_1.ConfigManager.MappingConfig.GetWeaponConfList()?.find(e => e.Value === t)) && (this.SetTextureTransitionByPath(i.DetectionDropDownIcon, n); o = ConfigManager_1.ConfigManager.MappingConfig.GetWeaponConfComment(i.Comment)) : (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("UiItem_DevelopmentGuide_AllTypeIcon"); this.SetTextureTransitionByPath(i, n); o = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_FilterTextAllWeaponFetter_Text") ?? "");
        this.GetText(0).SetText(o)
    }
}
exports.WeaponTitleItem = WeaponTitleItem;
//# sourceMappingURL=NewSoundSuitDropDownTitle.js.map
