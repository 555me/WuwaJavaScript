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
        this.AfM = void 0;
        this.Ppp = void 0;
        this.UfM = [];
        this.l6M = !0;
        this.BfM = t =>
        {
            var i, e;
            t < 0 || t >= this.UfM.length || (this.AfM?.SelectGridProxy(t); i = (t = this.UfM[t]).IsDefault; this.l6M = i; this._6M(); e = this.JgM()?.SelectLight(t) ?? t.Direction; this.ViewModel.CurrentLightId = t.Id; this.ViewModel.CurrentLightDirection = i ? 0 : Math.trunc(e), i) || this.Ppp?.SetDirection(e, t.Direction)
        };
        this.oDM = t =>
        {
            this.JgM()?.SetLightDirection(t);
            this.ViewModel.CurrentLightDirection = Math.trunc(t)
        };
        this.kfM = () =>
        {
            var t = new PhotoLightItem_1.PhotoLightItem;
            return t.OnLightClick = this.BfM, t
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
        this.AfM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.kfM);
        this.Ppp = new PhotoLightDirectionItem_1.PhotoLightDirectionItem;
        this.Ppp.OnDirectionChanged = this.oDM, await this.Ppp.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), await this.GfM()
    }
    async GfM()
    {
        this.UfM = [];
        var t = PhotoLightAll_1.configPhotoLightAll.GetConfigList();
        t && (this.UfM.push(...t); this.UfM.sort((t, i) => t.Id - i.Id)), await this.AfM.RefreshByDataAsync(this.UfM, !1, !0), 0 < this.UfM.length && (t = this.UfM.findIndex(t => t.IsDefault); this.BfM(0 <= t ? t : 0))
    }
    RefreshContentVisible()
    {
        var t = !this.IsCurrentTabBanned;
        this.GetLoopScrollViewComponent(1)?.RootUIComp.SetUIActive(t);
        this._6M()
    }
    _6M()
    {
        var t = !this.IsCurrentTabBanned;
        this.GetItem(3)?.SetUIActive(t && !this.l6M);
        this.GetItem(5)?.SetUIActive(t && this.l6M)
    }
    JgM()
    {
        return PhotographController_1.PhotographController.GetPhotoCameraComponent(8)
    }
}
exports.PhotoLightPanel = PhotoLightPanel;
//# sourceMappingURL=PhotoLightPanel.js.map
