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
        this.cg0 = void 0;
        this.HLn = void 0;
        this.dg0 = void 0;
        this.mg0 = () =>
        {
            this.dg0 && this.HLn && ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeBossChallengeStartRequest(this.HLn.InstId; this.dg0.SlotId)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.cg0 = new ButtonItem_1.ButtonItem(this.GetItem(1));
        this.cg0.SetFunction(this.mg0)
    }
    OnBeforeDestroy()
    {
        this.cg0 = void 0;
        this.HLn = void 0;
        this.dg0 = void 0
    }
    SetViewModel(e)
    {
        this.HLn = e
    }
    Refresh(e, t)
    {
        this.dg0 = e;
        e = !0 === this.HLn?.IsUseArchiveMode && void 0 !== e && !t;
        this.SetUiActive(e), e && this.gg0()
    }
    gg0()
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "Rogue_Record_Name"; this.dg0.ShowIndex.toString().padStart(2, "0"))
    }
}
exports.RoguelikeAchieveEntryPanel = RoguelikeAchieveEntryPanel;
//# sourceMappingURL=RoguelikeAchieveEntryPanel.js.map
