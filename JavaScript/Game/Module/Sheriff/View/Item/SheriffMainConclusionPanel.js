"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffMainConclusionPanel = void 0;
const UE = require("ue");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
SheriffMainConclusionInfo_1 = require("./SheriffMainConclusionInfo");
class SheriffMainConclusionPanel extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.Proxy = void 0;
        this.bT0 = void 0;
        this.qxt = () => new SheriffMainConclusionInfo_1.SheriffMainConclusionInfo(this.Proxy);
        this.PT0 = () =>
        {
            this.Proxy.RestartGameplay()
        };
        this.AT0 = () =>
        {
            this.Proxy.RequestConfirm().then(i =>
            {
                i && this.Proxy.CloseGameplay()
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIScrollViewWithScrollbarComponent], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[2;
this.PT0], [3;
this.AT0]]
    }
    OnStart()
    {
        this.Proxy = this.ExtraParams;
        this.GetButton(2)?.RootUIComp.SetUIActive(!1);
        this.bT0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0); this.qxt);
        var i = this.Proxy.GetQuestionList();
        this.bT0.RefreshByData(i, void 0, !0)
    }
    OnBeforeShow()
    {
        this.UiViewSequence?.PlayOrReplaySequenceByName("Start")
    }
}
exports.SheriffMainConclusionPanel = SheriffMainConclusionPanel;
//# sourceMappingURL=SheriffMainConclusionPanel.js.map
