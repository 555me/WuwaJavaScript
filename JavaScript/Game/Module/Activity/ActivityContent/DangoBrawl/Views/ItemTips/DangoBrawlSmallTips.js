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
        this.odM = !1;
        this.$VM = !1;
        this.sdM = t =>
        {
            this.SetUiActive(!0)
        };
        this.adM = t =>
        {
            this.odM || this.SetUiActive(!1)
        };
        this.qnM = (t, i) =>
        {
            0 !== i || (i = LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponent(); this.hdM(i)) || this.Hide()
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
        this.iU_.AddSequenceStartEvent("Start"; this.sdM);
        this.iU_.AddSequenceFinishEvent("Close"; this.adM)
    }
    OnBeforeDestroy()
    {
        this.WnM();
        this.WVM();
        this.OnTipsClosed = void 0
    }
    SetKeepOpenItem(t)
    {
        this.ndM = t
    }
    SetMaskAttach(t)
    {
        this.lLt = t
    }
    get KVM()
    {
        return void 0 !== this.lLt
    }
    ShowTips(t)
    {
        this.odM || (this.odM = !0; this.iU_?.StopSequenceByKey("Close"); this.iU_?.PlaySequence("Start")), t ? this.KVM ? (this.WnM(); this.QVM()) : (this.WVM(); this.QnM()) : (this.WnM(); this.WVM())
    }
    Hide()
    {
        this.WnM();
        this.WVM();
        this.odM ? (this.odM = !1; this.iU_?.PlaySequence("Close"); this.OnTipsClosed?.()) : this.SetUiActive(!1)
    }
    Refresh(t, i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i)
    }
    QVM()
    {
        this.$VM = !0;
        this.lLt?.RootUIComp?.SetUIActive(!0)
    }
    WVM()
    {
        this.$VM && (this.$VM = !1; this.lLt?.RootUIComp?.SetUIActive(!1))
    }
    QnM()
    {
        InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit("UI左键点击"; this.qnM)
    }
    WnM()
    {
        InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit("UI左键点击"; this.qnM)
    }
    hdM(t)
    {
        let i = t;
        for (let t = 0; i && t < 32; t++)
        {
            if (i === this.RootItem || i === this.ndM) return !0;
            i = i.GetParentAsUIItem()
        }
        return !1
    }
}
exports.DangoBrawlSmallTips = DangoBrawlSmallTips;
//# sourceMappingURL=DangoBrawlSmallTips.js.map
