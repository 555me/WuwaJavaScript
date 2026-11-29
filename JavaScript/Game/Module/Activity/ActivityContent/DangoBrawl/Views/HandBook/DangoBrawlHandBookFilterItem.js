"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookFilterItem = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class DangoBrawlHandBookFilterItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.CuM = () => this.OnClickFilter?.();
        this.puM = () => this.OnClickDelete?.()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.CuM], [3;
this.puM]]
    }
    OnStart()
    {
        this.GetItem(1).SetUIActive(!1)
    }
    RefreshFilterInfo(e)
    {
        var t = [];
        for (const r of e)
        {
            var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(r);
            i = i && MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name);
            i && t.push(i)
        }
        this.GetItem(1)?.SetUIActive(0 < t.length), t.length && this.GetText(2)?.SetText(t.join(","))
    }
}
exports.DangoBrawlHandBookFilterItem = DangoBrawlHandBookFilterItem;
//# sourceMappingURL=DangoBrawlHandBookFilterItem.js.map
