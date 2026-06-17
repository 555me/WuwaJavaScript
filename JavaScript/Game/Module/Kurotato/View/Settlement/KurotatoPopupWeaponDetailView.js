"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoPopupWeaponDetailView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid"),
    KurotatoItemInfoTipPanel_1 = require("../Overview/KurotatoItemInfoTipPanel");
class KurotatoPopupWeaponDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.IdC = new KurotatoItemInfoTipPanel_1.KurotatoItemInfoTipPanel, this.Gha = [],
            this.Xy = 0, this.Ynu = void 0, this.GOp = void 0, this.I5t = () => {
                this.CloseMe()
            }, this.qLn = () => {
                this.Gha.length <= 1 || (this.Xy = this.Xy <= 0 ? this.Gha.length - 1 : this.Xy - 1, this.bdC())
            }, this.GLn = () => {
                this.Gha.length <= 1 || (this.Xy = this.Xy >= this.Gha.length - 1 ? 0 : this.Xy + 1, this.bdC())
            }, this.ssp = (t, i, e) => {
                1 === i && (this.Ynu?.SetSelected(!1), this.Xy = e, this.bdC())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.I5t],
            [2, this.qLn],
            [3, this.GLn]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.OpenParam;
        this.IdC.IsOutside = t.IsOutSide ?? !1, await this.RdC()
    }
    async RdC() {
        await this.IdC.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner())
    }
    OnStart() {
        this.OOp();
        var t = this.OpenParam;
        this.Gha = t.CardData, this.Xy = t.Index, this.FOp(), this.NOp()
    }
    OOp() {
        this.GOp = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(4), () => {
            var t = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid;
            return t.BindCallback(this.ssp), t
        })
    }
    FOp() {
        const i = ModelManager_1.ModelManager.KurotatoModel;
        var t = this.Gha.map(t => ({
            Type: t.CardType,
            Id: t.IsConfigId ? t.SelectId : i.GetWeaponDataByIncId(t.SelectId)
                .WeaponId,
            IncId: t.SelectId,
            Count: 0
        }));
        this.GOp.RefreshByData(t, () => {
            this.bdC()
        })
    }
    bdC() {
        var t;
        this.Xy = Math.max(0, Math.min(this.Xy, this.Gha.length - 1)), 0 !== this.Gha.length && (this.Ynu
            ?.SetSelected(!1), this.Ynu = this.GOp.GetScrollItemByIndex(this.Xy), t = this.GOp
            .GetItemByIndex(this.Xy), this.IdC.Refresh(this.Gha[this.Xy].CardType, this.Gha[this.Xy]
                .SelectId, !0, !1), this.Ynu?.SetSelected(!0), t && this.GOp.LateScrollTo(t), this.NOp())
    }
    NOp() {
        var t = 1 < this.Gha.length;
        this.GetButton(2)
            ?.RootUIComp.SetUIActive(t), this.GetButton(3)
            ?.RootUIComp.SetUIActive(t)
    }
}
exports.KurotatoPopupWeaponDetailView = KurotatoPopupWeaponDetailView;
//# sourceMappingURL=KurotatoPopupWeaponDetailView.js.map
