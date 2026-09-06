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
        this.LNS = !1;
        this.DcM = !1;
        this.bNS = t =>
        {
            this.SetUiActive(!0)
        };
        this.DNS = t =>
        {
            this.LNS || this.SetUiActive(!1)
        };
        this.lBS = (t, i) =>
        {
            0 !== i || (i = LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponent(); this.UNS(i)) || this.Hide()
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
        this.iU_.AddSequenceStartEvent("Start"; this.bNS);
        this.iU_.AddSequenceFinishEvent("Close"; this.DNS)
    }
    OnBeforeDestroy()
    {
        this.fBS();
        this.AcM();
        this.OnTipsClosed = void 0
    }
    SetKeepOpenItem(t)
    {
        this.PNS = t
    }
    SetMaskAttach(t)
    {
        this.lLt = t
    }
    get UcM()
    {
        return void 0 !== this.lLt
    }
    ShowTips(t)
    {
        this.LNS || (this.LNS = !0; this.iU_?.StopSequenceByKey("Close"); this.iU_?.PlaySequence("Start")), t ? this.UcM ? (this.fBS(); this.BcM()) : (this.AcM(); this.pBS()) : (this.fBS(); this.AcM())
    }
    Hide()
    {
        this.fBS();
        this.AcM();
        this.LNS ? (this.LNS = !1; this.iU_?.PlaySequence("Close"); this.OnTipsClosed?.()) : this.SetUiActive(!1)
    }
    Refresh(t, i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i)
    }
    BcM()
    {
        this.DcM = !0;
        this.lLt?.RootUIComp?.SetUIActive(!0)
    }
    AcM()
    {
        this.DcM && (this.DcM = !1; this.lLt?.RootUIComp?.SetUIActive(!1))
    }
    pBS()
    {
        InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit("UI左键点击"; this.lBS)
    }
    fBS()
    {
        InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit("UI左键点击"; this.lBS)
    }
    UNS(t)
    {
        let i = t;
        for (let t = 0; i && t < 32; t++)
        {
            if (i === this.RootItem || i === this.PNS) return !0;
            i = i.GetParentAsUIItem()
        }
        return !1
    }
}
exports.DangoBrawlSmallTips = DangoBrawlSmallTips;
//# sourceMappingURL=DangoBrawlSmallTips.js.map
