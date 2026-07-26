"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoguelikeAchieveEntryPanel = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
LguiUtil_1 = require("../../../Util/LguiUtil");
class RoguelikeAchieveEntryPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.vg0 = void 0;
        this.HLn = void 0;
        this.yg0 = void 0;
        this.Sg0 = () =>
        {
            this.yg0 && this.HLn && ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeBossChallengeStartRequest(this.HLn.InstId; this.yg0.SlotId)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.vg0 = new ButtonItem_1.ButtonItem(this.GetItem(1));
        this.vg0.SetFunction(this.Sg0)
    }
    OnBeforeDestroy()
    {
        this.vg0 = void 0;
        this.HLn = void 0;
        this.yg0 = void 0
    }
    SetViewModel(e)
    {
        this.HLn = e
    }
    Refresh(e, t)
    {
        this.yg0 = e;
        e = !0 === this.HLn?.IsUseArchiveMode && void 0 !== e && !t;
        this.SetUiActive(e), e && this.Mg0()
    }
    Mg0()
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "Rogue_Record_Name"; this.yg0.ShowIndex.toString().padStart(2, "0"))
    }
}
exports.RoguelikeAchieveEntryPanel = RoguelikeAchieveEntryPanel;
//# sourceMappingURL=RoguelikeAchieveEntryPanel.js.map
