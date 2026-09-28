"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackOccupationBtnItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
class DangoBrawlBackpackOccupationBtnItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.TBS = 0;
        this.jbe = () =>
        {
            var e = new DangoBrawlInterface_1.DangoBrawlHandBookViewOpenData;
            e.Tab = DangoBrawlInterface_1.EDangoBrawlHandBookTab.Occupation;
            e.SelectedOccupationId = this.TBS, UiManager_1.UiManager.OpenView("DangoBrawlHandBookView", e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText]];
        this.BtnBindInfo = [[0;
this.jbe]]
    }
    Refresh(e)
    {
        this.TBS = e;
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(e);
        this.SetTextureByPath(e?.IconRound ?? ""; this.GetTexture(1)), e?.ColorBackpack && (e = UE.Color.FromHex(e.ColorBackpack), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackRoleOccupationTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackRoleOccupationTitle); this.GetText(3)?.SetFontOutlineColor(e))
    }
    OnDragStart()
    {
        this.SetUiActive(!1)
    }
    OnDragEndAnyWay()
    {
        this.SetUiActive(!0)
    }
}
exports.DangoBrawlBackpackOccupationBtnItem = DangoBrawlBackpackOccupationBtnItem;
//# sourceMappingURL=DangoBrawlBackpackOccupationBtnItem.js.map
