"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeEntranceButton = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ButtonItem_1 = require("../../../../../Common/Button/ButtonItem");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class RoverlikeEntranceButton extends ButtonItem_1.ButtonItem
{
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText])
    }
    RefreshSaveInfo(e)
    {
        var t = this.GetItem(3);
        r = !0 === e?.HasSaveProgress();
        t?.SetUIActive(r), r && (t = this.GetText(4); r = e.HistoryInsInfo; e = (e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(r.T_v)?.Name) ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? "" : ""; r = `${r.iqs??0}/` + (r.R_v ?? 0), LguiUtil_1.LguiUtil.SetLocalTextNew(t, "RoverRogue_GameProcessShow", e, r))
    }
    RefreshNewLevelUnlockRedDot(e)
    {
        e = !0 === e?.HasNewLevelUnlockRedDot();
        this.GetItem(2)?.SetUIActive(e)
    }
}
exports.RoverlikeEntranceButton = RoverlikeEntranceButton;
//# sourceMappingURL=RoverlikeEntranceButton.js.map
