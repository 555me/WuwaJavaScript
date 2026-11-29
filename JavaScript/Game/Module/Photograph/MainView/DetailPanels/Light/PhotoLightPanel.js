"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoLightPanel = void 0;
const UE = require("ue");
PhotoLightAll_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoLightAll");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
PhotographController_1 = require("../../../PhotographController");
PhotoDetailPanelBase_1 = require("../PhotoDetailPanelBase");
PhotoLightDirectionItem_1 = require("./PhotoLightDirectionItem");
PhotoLightItem_1 = require("./PhotoLightItem");
class PhotoLightPanel extends PhotoDetailPanelBase_1.PhotoDetailPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ObM = void 0;
        this.Ppp = void 0;
        this.qbM = [];
        this.hhE = !0;
        this.FbM = t =>
        {
            var i, e;
            t < 0 || t >= this.qbM.length || (this.ObM?.SelectGridProxy(t); i = (t = this.qbM[t]).IsDefault; this.hhE = i; this.lhE(); e = this.obM()?.SelectLight(t) ?? t.Direction; this.ViewModel.CurrentLightId = t.Id; this.ViewModel.CurrentLightDirection = i ? 0 : Math.trunc(e), i) || this.Ppp?.SetDirection(e, t.Direction)
        };
        this.N6M = t =>
        {
            this.obM()?.SetLightDirection(t);
            this.ViewModel.CurrentLightDirection = Math.trunc(t)
        };
        this.VbM = () =>
        {
            var t = new PhotoLightItem_1.PhotoLightItem;
            return t.OnLightClick = this.FbM, t
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIText]]
    }
    get TabLockPanelIndex()
    {
        return 6
    }
    get SubTabLockPanelIndex()
    {
        return 8
    }
    async OnBeforeStartAsync()
    {
        this.GetItem(0)?.SetUIActive(!1);
        this.ObM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.VbM);
        this.Ppp = new PhotoLightDirectionItem_1.PhotoLightDirectionItem;
        this.Ppp.OnDirectionChanged = this.N6M, await this.Ppp.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), await this.HbM()
    }
    async HbM()
    {
        this.qbM = [];
        var t = PhotoLightAll_1.configPhotoLightAll.GetConfigList();
        t && (this.qbM.push(...t); this.qbM.sort((t, i) => t.Id - i.Id)), await this.ObM.RefreshByDataAsync(this.qbM, !1, !0), 0 < this.qbM.length && (t = this.qbM.findIndex(t => t.IsDefault); this.FbM(0 <= t ? t : 0))
    }
    RefreshContentVisible()
    {
        var t = !this.IsCurrentTabBanned;
        this.GetLoopScrollViewComponent(1)?.RootUIComp.SetUIActive(t);
        this.lhE()
    }
    lhE()
    {
        var t = !this.IsCurrentTabBanned;
        this.GetItem(3)?.SetUIActive(t && !this.hhE);
        this.GetItem(5)?.SetUIActive(t && this.hhE)
    }
    obM()
    {
        return PhotographController_1.PhotographController.GetPhotoCameraComponent(8)
    }
}
exports.PhotoLightPanel = PhotoLightPanel;
//# sourceMappingURL=PhotoLightPanel.js.map
