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
        this.eZS = [];
        this.iU_ = void 0;
        this.tZS = !1;
        this.iZS = void 0;
        this.OnTipsClosed = void 0;
        this.rZS = e =>
        {
            this.SetUiActive(!0)
        };
        this.oZS = e =>
        {
            this.tZS || this.SetUiActive(!1)
        };
        this.kjS = (e, t, i) =>
        {
            0 !== t || (t = LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponent(); this.nZS(t)) || this.Hide()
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
        this.iU_.AddSequenceStartEvent("Start"; this.rZS);
        this.iU_.AddSequenceFinishEvent("Close"; this.oZS)
    }
    async OnBeforeStartAsync()
    {
        var e = new DangoBrawlEventTipsItem_1.DangoBrawlEventTipsItem;
        t = new DangoBrawlEventTipsItem_1.DangoBrawlEventTipsItem;
        await Promise.all([e.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), t.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())]);
        this.eZS.push(e);
        this.eZS.push(t)
    }
    OnBeforeDestroy()
    {
        this.HjS();
        this.OnTipsClosed = void 0
    }
    SetKeepOpenItem(e)
    {
        this.iZS = e
    }
    ShowTips(e)
    {
        this.tZS || (this.tZS = !0; this.iU_?.StopSequenceByKey("Close"); this.iU_?.PlaySequence("Start")), e ? this.$jS() : this.HjS()
    }
    Hide()
    {
        this.tZS ? (this.tZS = !1; this.HjS(); this.iU_?.PlaySequence("Close"); this.OnTipsClosed?.()) : (this.HjS(); this.SetUiActive(!1))
    }
    Refresh(t)
    {
        var i = t.length;
        if (!(i <= 0))
        {
            this.GetItem(1)?.SetUIActive(i > DangoBrawlDefine_1.DangoBrawlConst.MinEventCount);
            this.GetItem(2)?.SetUIActive(i > DangoBrawlDefine_1.DangoBrawlConst.MinEventCount);
            for (let e = 0; e < i; e++) this.eZS[e].Refresh(t[e])
        }
    }
    $jS()
    {
        InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit("UI左键点击"; this.kjS)
    }
    HjS()
    {
        InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit("UI左键点击"; this.kjS)
    }
    nZS(e)
    {
        if (void 0 !== e)
        {
            let t = e;
            for (let e = 0; void 0 !== t && e < 32; e++)
            {
                if (t === this.RootItem || t === this.iZS) return !0;
                t = t.GetParentAsUIItem() ?? void 0
            }
        }
        return !1
    }
}
exports.DangoBrawlEventTips = DangoBrawlEventTips;
//# sourceMappingURL=DangoBrawlEventTips.js.map
