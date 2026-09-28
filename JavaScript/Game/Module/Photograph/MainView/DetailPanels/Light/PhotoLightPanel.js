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
        this.aZS = void 0;
        this.Ppp = void 0;
        this.hZS = [];
        this.ITM = !0;
        this.lZS = t =>
        {
            var i, e;
            t < 0 || t >= this.hZS.length || (this.aZS?.SelectGridProxy(t); i = (t = this.hZS[t]).IsDefault; this.ITM = i; this.TTM(); e = this.wJS()?.SelectLight(t) ?? t.Direction; this.ViewModel.CurrentLightId = t.Id; this.ViewModel.CurrentLightDirection = i ? 0 : Math.trunc(e), i) || this.Ppp?.SetDirection(e, t.Direction)
        };
        this.IcM = t =>
        {
            this.wJS()?.SetLightDirection(t);
            this.ViewModel.CurrentLightDirection = Math.trunc(t)
        };
        this.uZS = () =>
        {
            var t = new PhotoLightItem_1.PhotoLightItem;
            return t.OnLightClick = this.lZS, t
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
        this.aZS = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.uZS);
        this.Ppp = new PhotoLightDirectionItem_1.PhotoLightDirectionItem;
        this.Ppp.OnDirectionChanged = this.IcM, await this.Ppp.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), await this.cZS()
    }
    async cZS()
    {
        this.hZS = [];
        var t = PhotoLightAll_1.configPhotoLightAll.GetConfigList();
        t && (this.hZS.push(...t); this.hZS.sort((t, i) => t.Id - i.Id)), await this.aZS.RefreshByDataAsync(this.hZS, !1, !0), 0 < this.hZS.length && (t = this.hZS.findIndex(t => t.IsDefault); this.lZS(0 <= t ? t : 0))
    }
    RefreshContentVisible()
    {
        var t = !this.IsCurrentTabBanned;
        this.GetLoopScrollViewComponent(1)?.RootUIComp.SetUIActive(t);
        this.TTM()
    }
    TTM()
    {
        var t = !this.IsCurrentTabBanned;
        this.GetItem(3)?.SetUIActive(t && !this.ITM);
        this.GetItem(5)?.SetUIActive(t && this.ITM)
    }
    wJS()
    {
        return PhotographController_1.PhotographController.GetPhotoCameraComponent(8)
    }
}
exports.PhotoLightPanel = PhotoLightPanel;
//# sourceMappingURL=PhotoLightPanel.js.map
