"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsItemDetailTabView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    SurvivorsRogueCardBase_1 = require("../Card/SurvivorsRogueCardBase"),
    SurvivorsRogueCardDataFactory_1 = require("../Card/SurvivorsRogueCardDataFactory");
class SurvivorsItemDetailTabView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eVi = void 0, this.Spt = void 0, this.Qld = () => {
            var i = new SurvivorsItemGrid;
            return i.SetClickCallback(this.Wvt), i.SetCanExecuteChange(this.Lke), i
        }, this.Wvt = (i, t) => {
            this.BFd(t), this.Spt?.SelectGridProxy(i)
        }, this.Lke = i => this.Spt?.GetSelectedGridIndex() !== i
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        this.eVi = new SurvivorsRogueCardBase_1.SurvivorsRogueCardBase, await this.eVi
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.Spt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1),
                this.GetItem(2)
                .GetOwner(), this.Qld)
    }
    OnStart() {
        var i = ModelManager_1.ModelManager.SurvivorsRogueModel.GainData.GetItemGainList();
        0 === i.length ? this.jQd(!0) : (this.jQd(!1), this.Spt?.RefreshByDataAsync(i)
            .then(() => {
                this.Spt?.ScrollToGridIndex(0), this.Spt.UnsafeGetGridProxy(0)
                    ?.SetToggleStateForce(!0, !0, !0)
            })), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "SurvivorsPropAttribute_PropNum", i
            .length)
    }
    jQd(i) {
        this.GetItem(4)
            ?.SetUIActive(!i), this.GetItem(5)
            ?.SetUIActive(i), this.GetTexture(6)
            ?.SetUIActive(!i)
    }
    BFd(i) {
        void 0 === i ? this.eVi?.SetUiActive(!1) : (this.eVi?.SetUiActive(!0), i =
            SurvivorsRogueCardDataFactory_1.SurvivorsRogueCardDataFactory.CreateGeneralItem(i), this.eVi
            ?.Apply(i))
    }
}
exports.SurvivorsItemDetailTabView = SurvivorsItemDetailTabView;
class SurvivorsItemGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.kFd = -1, this.eTt = void 0, this.Lke = void 0, this.H5e = void 0, this.Jgt =
            i => {
                this.eTt && this.eTt(this.GridIndex, this.kFd)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIExtendToggle],
            [7, UE.UIItem],
            [8, UE.UISprite]
        ], this.BtnBindInfo = [
            [6, this.Jgt]
        ]
    }
    OnStart() {
        this.H5e = this.GetExtendToggle(6), this.H5e?.CanExecuteChange.Bind(() => !this.Lke || this.Lke(this
            .GridIndex))
    }
    SetClickCallback(i) {
        this.eTt = i
    }
    SetCanExecuteChange(i) {
        this.Lke = i
    }
    SetToggleStateForce(i, t = !1, e = !1) {
        this.H5e?.SetToggleStateForce(i ? 1 : 0, t, !1, e)
    }
    Refresh(i, t, e) {
        this.kFd = i.ConfigId;
        i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsItem(this.kFd);
        this.SetTextureByPath(i.Icon, this.GetTexture(1)), this.GetText(2)
            ?.ShowTextNew(i.Name), this.SetQualityIconById(this.GetSprite(0), i.Quality), this
            .SetToggleStateForce(t, !1, !0)
    }
    OnDeselected(i) {
        this.SetToggleStateForce(!1, !1, !1)
    }
}
//# sourceMappingURL=SurvivorsItemDetailTabView.js.map
