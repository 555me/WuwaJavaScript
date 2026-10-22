"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlSmallTips = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiViewSequence_1 = require("../../../../../../Ui/Base/UiViewSequence");
InputDistributeController_1 = require("../../../../../../Ui/InputDistribute/InputDistributeController");
LguiEventSystemManager_1 = require("../../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class DangoBrawlSmallTips extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.tZS = !1;
        this.uDM = !1;
        this.rZS = t =>
        {
            this.SetUiActive(!0)
        };
        this.oZS = t =>
        {
            this.tZS || this.SetUiActive(!1)
        };
        this.kjS = (t, i) =>
        {
            0 !== i || (i = LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponent(); this.nZS(i)) || this.Hide()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    OnBeforeCreateImplement()
    {
        this.iU_ = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.AddUiBehavior(this.iU_);
        this.iU_.AddSequenceStartEvent("Start"; this.rZS);
        this.iU_.AddSequenceFinishEvent("Close"; this.oZS)
    }
    OnBeforeDestroy()
    {
        this.HjS();
        this.cDM();
        this.OnTipsClosed = void 0
    }
    SetKeepOpenItem(t)
    {
        this.iZS = t
    }
    SetMaskAttach(t)
    {
        this.lLt = t
    }
    get dDM()
    {
        return void 0 !== this.lLt
    }
    ShowTips(t)
    {
        this.tZS || (this.tZS = !0; this.iU_?.StopSequenceByKey("Close"); this.iU_?.PlaySequence("Start")), t ? this.dDM ? (this.HjS(); this.mDM()) : (this.cDM(); this.$jS()) : (this.HjS(); this.cDM())
    }
    Hide()
    {
        this.HjS();
        this.cDM();
        this.tZS ? (this.tZS = !1; this.iU_?.PlaySequence("Close"); this.OnTipsClosed?.()) : this.SetUiActive(!1)
    }
    Refresh(t, i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i)
    }
    mDM()
    {
        this.uDM = !0;
        this.lLt?.RootUIComp?.SetUIActive(!0)
    }
    cDM()
    {
        this.uDM && (this.uDM = !1; this.lLt?.RootUIComp?.SetUIActive(!1))
    }
    $jS()
    {
        InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit("UI左键点击"; this.kjS)
    }
    HjS()
    {
        InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit("UI左键点击"; this.kjS)
    }
    nZS(t)
    {
        let i = t;
        for (let t = 0; i && t < 32; t++)
        {
            if (i === this.RootItem || i === this.iZS) return !0;
            i = i.GetParentAsUIItem()
        }
        return !1
    }
}
exports.DangoBrawlSmallTips = DangoBrawlSmallTips;
//# sourceMappingURL=DangoBrawlSmallTips.js.map
