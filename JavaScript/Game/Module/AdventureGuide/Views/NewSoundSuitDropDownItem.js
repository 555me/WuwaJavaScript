"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewSoundWeaponDropDownItem = exports.NewSoundSuitDropDownItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../Manager/ConfigManager");
DropDownItemBase_1 = require("../../Common/DropDown/Item/DropDownItemBase");
VisionFetterSuitItem_1 = require("../../Phantom/Vision/View/VisionFetterSuitItem");
class NewSoundSuitDropDownItem extends DropDownItemBase_1.DropDownItemBase
{
    constructor()
    {
        super(...arguments);
        this.bxt = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIItem]];
        this.BtnBindInfo = []
    }
    OnStart()
    {
        this.GetItem(4).SetUIActive(!1);
        this.GetText(3).SetUIActive(!1)
    }
    GetDropDownToggle()
    {
        return this.GetExtendToggle(0)
    }
    OnShowDropDownItemBase(e)
    {
        this.bxt = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(2));
        this.bxt.Init();
        var t = e;
        let o = "";
        o = 0 < e ? (e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e), MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.FetterGroupName) ?? "") : MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_FilterTextAllVisionFetter_Text") ?? "";
        this.GetText(1).SetText(o);
        e = t ? ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t) : void 0;
        this.bxt.Update(e);
        this.bxt.SetActive(!0)
    }
    OnBeforeDestroy()
    {
        this.bxt?.Destroy()
    }
}
exports.NewSoundSuitDropDownItem = NewSoundSuitDropDownItem;
class NewSoundWeaponDropDownItem extends DropDownItemBase_1.DropDownItemBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UITextureTransitionComponent]];
        this.BtnBindInfo = []
    }
    GetDropDownToggle()
    {
        return this.GetExtendToggle(0)
    }
    OnShowDropDownItemBase(t)
    {
        var e;
        o = this.GetUiTextureTransitionComponent(2);
        let n = "";
        0 < t ? (e = ConfigManager_1.ConfigManager.MappingConfig.GetWeaponConfList()?.find(e => e.Value === t)) && (this.SetTextureTransitionByPath(e.DetectionDropDownIcon, o); n = ConfigManager_1.ConfigManager.MappingConfig.GetWeaponConfComment(e.Comment) ?? "") : (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("UiItem_DevelopmentGuide_AllTypeIcon"); this.SetTextureTransitionByPath(e, o); n = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_FilterTextAllWeaponFetter_Text") ?? "");
        this.GetText(1).SetText(n)
    }
}
exports.NewSoundWeaponDropDownItem = NewSoundWeaponDropDownItem;
//# sourceMappingURL=NewSoundSuitDropDownItem.js.map
