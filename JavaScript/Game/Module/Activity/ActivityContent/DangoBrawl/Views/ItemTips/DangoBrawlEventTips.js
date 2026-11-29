"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlEventTips = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiViewSequence_1 = require("../../../../../../Ui/Base/UiViewSequence");
InputDistributeController_1 = require("../../../../../../Ui/InputDistribute/InputDistributeController");
LguiEventSystemManager_1 = require("../../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlEventTipsItem_1 = require("./DangoBrawlEventTipsItem");
class DangoBrawlEventTips extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.rdM = [];
        this.iU_ = void 0;
        this.odM = !1;
        this.ndM = void 0;
        this.OnTipsClosed = void 0;
        this.sdM = e =>
        {
            this.SetUiActive(!0)
        };
        this.adM = e =>
        {
            this.odM || this.SetUiActive(!1)
        };
        this.qnM = (e, t, i) =>
        {
            0 !== t || (t = LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponent(); this.hdM(t)) || this.Hide()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    OnBeforeCreateImplement()
    {
        this.iU_ = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.AddUiBehavior(this.iU_);
        this.iU_.AddSequenceStartEvent("Start"; this.sdM);
        this.iU_.AddSequenceFinishEvent("Close"; this.adM)
    }
    async OnBeforeStartAsync()
    {
        var e = new DangoBrawlEventTipsItem_1.DangoBrawlEventTipsItem;
        t = new DangoBrawlEventTipsItem_1.DangoBrawlEventTipsItem;
        await Promise.all([e.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), t.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())]);
        this.rdM.push(e);
        this.rdM.push(t)
    }
    OnBeforeDestroy()
    {
        this.WnM();
        this.OnTipsClosed = void 0
    }
    SetKeepOpenItem(e)
    {
        this.ndM = e
    }
    ShowTips(e)
    {
        this.odM || (this.odM = !0; this.iU_?.StopSequenceByKey("Close"); this.iU_?.PlaySequence("Start")), e ? this.QnM() : this.WnM()
    }
    Hide()
    {
        this.odM ? (this.odM = !1; this.WnM(); this.iU_?.PlaySequence("Close"); this.OnTipsClosed?.()) : (this.WnM(); this.SetUiActive(!1))
    }
    Refresh(t)
    {
        var i = t.length;
        if (!(i <= 0))
        {
            this.GetItem(1)?.SetUIActive(i > DangoBrawlDefine_1.DangoBrawlConst.MinEventCount);
            this.GetItem(2)?.SetUIActive(i > DangoBrawlDefine_1.DangoBrawlConst.MinEventCount);
            for (let e = 0; e < i; e++) this.rdM[e].Refresh(t[e])
        }
    }
    QnM()
    {
        InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit("UI左键点击"; this.qnM)
    }
    WnM()
    {
        InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit("UI左键点击"; this.qnM)
    }
    hdM(e)
    {
        if (void 0 !== e)
        {
            let t = e;
            for (let e = 0; void 0 !== t && e < 32; e++)
            {
                if (t === this.RootItem || t === this.ndM) return !0;
                t = t.GetParentAsUIItem() ?? void 0
            }
        }
        return !1
    }
}
exports.DangoBrawlEventTips = DangoBrawlEventTips;
//# sourceMappingURL=DangoBrawlEventTips.js.map
