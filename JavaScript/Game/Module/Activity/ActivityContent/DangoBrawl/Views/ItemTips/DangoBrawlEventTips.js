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
        this.wNS = [];
        this.iU_ = void 0;
        this.LNS = !1;
        this.PNS = void 0;
        this.OnTipsClosed = void 0;
        this.bNS = e =>
        {
            this.SetUiActive(!0)
        };
        this.DNS = e =>
        {
            this.LNS || this.SetUiActive(!1)
        };
        this.lBS = (e, t, i) =>
        {
            0 !== t || (t = LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponent(); this.UNS(t)) || this.Hide()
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
        this.iU_.AddSequenceStartEvent("Start"; this.bNS);
        this.iU_.AddSequenceFinishEvent("Close"; this.DNS)
    }
    async OnBeforeStartAsync()
    {
        var e = new DangoBrawlEventTipsItem_1.DangoBrawlEventTipsItem;
        t = new DangoBrawlEventTipsItem_1.DangoBrawlEventTipsItem;
        await Promise.all([e.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), t.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())]);
        this.wNS.push(e);
        this.wNS.push(t)
    }
    OnBeforeDestroy()
    {
        this.fBS();
        this.OnTipsClosed = void 0
    }
    SetKeepOpenItem(e)
    {
        this.PNS = e
    }
    ShowTips(e)
    {
        this.LNS || (this.LNS = !0; this.iU_?.StopSequenceByKey("Close"); this.iU_?.PlaySequence("Start")), e ? this.pBS() : this.fBS()
    }
    Hide()
    {
        this.LNS ? (this.LNS = !1; this.fBS(); this.iU_?.PlaySequence("Close"); this.OnTipsClosed?.()) : (this.fBS(); this.SetUiActive(!1))
    }
    Refresh(t)
    {
        var i = t.length;
        if (!(i <= 0))
        {
            this.GetItem(1)?.SetUIActive(i > DangoBrawlDefine_1.DangoBrawlConst.MinEventCount);
            this.GetItem(2)?.SetUIActive(i > DangoBrawlDefine_1.DangoBrawlConst.MinEventCount);
            for (let e = 0; e < i; e++) this.wNS[e].Refresh(t[e])
        }
    }
    pBS()
    {
        InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit("UI左键点击"; this.lBS)
    }
    fBS()
    {
        InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit("UI左键点击"; this.lBS)
    }
    UNS(e)
    {
        if (void 0 !== e)
        {
            let t = e;
            for (let e = 0; void 0 !== t && e < 32; e++)
            {
                if (t === this.RootItem || t === this.PNS) return !0;
                t = t.GetParentAsUIItem() ?? void 0
            }
        }
        return !1
    }
}
exports.DangoBrawlEventTips = DangoBrawlEventTips;
//# sourceMappingURL=DangoBrawlEventTips.js.map
