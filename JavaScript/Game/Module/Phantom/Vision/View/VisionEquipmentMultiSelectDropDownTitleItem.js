"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionEquipmentMultiSelectDropDownTitleItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
MultiSelectTitleItemBase_1 = require("../../../Common/DropDown/Item/MultiSelectTitleItemBase");
VisionFetterSuitItem_1 = require("./VisionFetterSuitItem");
class VisionEquipmentMultiSelectDropDownTitleItem extends MultiSelectTitleItemBase_1.MultiSelectTitleItemBase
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
    ShowMultiSelectTitle(e)
    {
        var t, i;
        if (this.bxt || (this.bxt = new VisionFetterSuitItem_1.VisionFetterSuitItem(this.GetItem(1)); this.bxt.Init().finally(() =>
            {})); 0 === e.length || e.includes(0)) t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_FilterTextAllVisionFetter_Text") ?? "";
        this.GetText(0).SetText(t);
        this.bxt.SetActive(!1);
        else if (1 === e.length) t = e[0];
        t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t);
        i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.FetterGroupName) ?? "";
        this.GetText(0).SetText(i);
        this.bxt.Update(t);
        this.bxt.SetActive(!0);
        else
        {
            var s;
            r = [];
            for (const n of e) 0 < n && (s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(n), r.push(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s.FetterGroupName) ?? ""));
            this.GetText(0).SetText(r.join(","));
            this.bxt.SetActive(!1)
        }
    }
    OnBeforeDestroy()
    {
        this.bxt?.Destroy()
    }
}
exports.VisionEquipmentMultiSelectDropDownTitleItem = VisionEquipmentMultiSelectDropDownTitleItem;
//# sourceMappingURL=VisionEquipmentMultiSelectDropDownTitleItem.js.map
