"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchHandBookView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    FloroRanchCardItem_1 = require("./Item/FloroRanchCardItem"),
    FloroRanchHandBookItem_1 = require("./Item/FloroRanchHandBookItem");
class FloroRanchHandBookView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.hDp = 0, this.a8e = 0, this.UVi = void 0, this.c4u = void 0, this.eVi =
            void 0, this.aPu = () => void 0 !== this.UVi, this.Bco = i => {
                this.UVi?.OnDeselected(), (this.UVi = i)
                    .OnSelected(), this.NOu(), this.hPu(i.Data)
            }, this.hPu = i => {
                this.eVi.CardType = this.a8e, this.eVi.Refresh(i.Id, !1, 0), this.eVi.SetItemAlpha(1), this.eVi
                    .HideNewLabel(), i.IsUnLock || this.eVi.SetLock()
            }, this.VOu = () => 0 !== this.a8e, this.jOu = () => 1 !== this.a8e, this.vG1 = () => {
                this.a8e = 0, this.GetExtendToggle(3)
                    ?.SetToggleStateForce(0), this.Og()
            }, this.lPu = () => {
                this.a8e = 1, this.GetExtendToggle(2)
                    ?.SetToggleStateForce(0), this.Og()
            }, this.AMo = () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchDataRedDot), this.CloseMe()
            }, this._Pu = () => {
                var i = new FloroRanchHandBookItem_1.FloroRanchHandBookItem;
                return i.ActivityDataType = this.hDp, i.OnClickCallback = this.Bco, i.IsSelectedItem = this.aPu,
                    i
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIVerticalLayout],
            [2, UE.UIExtendToggle],
            [3, UE.UIExtendToggle],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIVerticalLayout],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.AMo],
            [2, this.vG1],
            [3, this.lPu]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.OpenParam?.ActivityDataType ?? 0;
        this.hDp = i, this.GetExtendToggle(2)
            ?.CanExecuteChange.Bind(this.VOu), this.GetExtendToggle(3)
            ?.CanExecuteChange.Bind(this.jOu), this.eVi = new FloroRanchCardItem_1.FloroRanchCardItem, this.eVi
            .SetActivityDataType(this.hDp), this.eVi.OverrideTermViewType = 1, await this.eVi
            .CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner()), this.eVi.SetInteractive(!1), this.c4u = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(4), this._Pu, void 0, !0), await this.Og(),
            this.NOu()
    }
    lDp() {
        return ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(this.hDp)
    }
    async Og() {
        this.UVi?.OnDeselected(), this.UVi = void 0;
        var i = this.lDp(),
            t = i.GetUnlockNum(this.a8e),
            i = i.GetTotalNum(this.a8e);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "FloroRanchHandBookProgress", t, i);
        let e = [0];
        0 === this.a8e && (e = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRaceDataList(!0)
            .map(i => i.Id)), await this.c4u.RefreshByDataAsync(e), this.c4u.ScrollToTop(0)
    }
    NOu() {
        var i = this.lDp();
        this.GetItem(9)
            ?.SetUIActive(i.IsCardHasRedDot()), this.GetItem(10)
            ?.SetUIActive(i.IsToyHasRedDot())
    }
}
exports.FloroRanchHandBookView = FloroRanchHandBookView;
//# sourceMappingURL=FloroRanchHandBookView.js.map
