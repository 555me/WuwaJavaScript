"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRandomEventView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchRandomEventItem_1 = require("./Item/FloroRanchRandomEventItem"),
    FloroRanchToyGridItem_1 = require("./Item/FloroRanchToyGridItem");
class FloroRanchRandomEventView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.pIa = void 0, this.PNo = void 0, this.iO1 = void 0, this.IDu = 0, this.Juu = new Map, this.xQu = void 0, this.rcu = async i => {
            var e = new FloroRanchToyGridItem_1.FloroRanchToyGridItem,
                t = (e.BindClickCallback(this.kdu), this.GetItem(11)),
                r = this.GetItem(10),
                t = LguiUtil_1.LguiUtil.CopyItem(t, r);
            await e.CreateThenShowByActorAsync(t.GetOwner()), this.Juu.set(i, e)
        }, this.Bad = i => {
            this.GetItem(10).SetUIActive(i)
        }, this.R$c = i => {
            this.jzc(i), this.$zc()
        }, this.kdu = i => {
            i < 0 || (UiManager_1.UiManager.OpenView("FloroRanchShopTipView", {
                ToyPoint: i,
                SellCallback: this.R$c,
                ShowToyListCallback: this.Bad
            }), this.Juu.get(i)?.SetSelectState(!1))
        }, this.TDu = () => {
            var i = new FloroRanchRandomEventItem_1.FloroRanchRandomEventItem;
            return i.BindClickCallback(this.bDu), i
        }, this.sOt = () => {
            var i, e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
            e && (e = e.Id, i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId, FloroRanchController_1.FloroRanchController.SendFloroRanchEventChoiceRequest(e, i, this.pIa.w5n, this.IDu, i => {
                this.CloseMe(), this.PNo?.()
            }))
        }, this.bDu = (i, e) => {
            this.IDu !== e && (this.IDu = e, this.iO1.SelectGridProxy(i), this.GetButton(8).SetSelfInteractive(!0))
        }, this.Ndu = () => {
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.HideRecordView()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.SpineSkeletonAnimationComponent],
            [5, UE.UIItem],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.sOt],
            [9, this.Ndu]
        ]
    }
    async OnBeforeStartAsync() {
        var i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
        if (i) {
            this.Juu.clear();
            var e = [],
                t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount;
            for (let i = 0; i < t; i++) e.push(this.rcu(i));
            this.GetItem(11).SetUIActive(!1), await Promise.all(e);
            var r = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
                i = i.GetFloroRanchParamConfig(),
                a = i.Spine,
                i = i.SpineSkeletonData,
                r = 0 <= r && r < a.length && r < i.length ? r : 0,
                a = a[r],
                i = i[r],
                r = (await this.SetSpineAssetByPath(a, i, this.GetSpine(4)), this.Qh_(), this.OpenParam),
                a = (this.PNo = r.CloseCallback, this.pIa = r.EventData, this.iO1 = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.TDu), this.pIa.zru);
            this.iO1?.RefreshByData(a)
        }
    }
    OnBeforeShow() {
        var i = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchWeeklyEventById(this.pIa.J2s);
        this.GetText(1)?.ShowTextNew(i.Title), this.IDu = 0, this.GetButton(8).SetSelfInteractive(!1), this.GetSpine(4).SetAnimation(0, "idle", !0), this.$zc(), this.xQu.SetEnableUiBlur(!0), this.GetVerticalLayout(6).GetOwner().GetComponentByClass(UE.UIInturnAnimController.StaticClass())?.Play()
    }
    OnBeforeHide() {
        this.xQu.SetEnableUiBlur(!1)
    }
    Qh_() {
        this.xQu = new UE.TsUiBlur_C, this.xQu.SetEnableUiBlur(!1)
    }
    $zc() {
        var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount;
        for (let i = 0; i < e; i++) ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetToyEntityByPoint(i) ? this.Cid(i) : this.jzc(i)
    }
    Cid(i) {
        var e = this.Juu.get(i);
        e && (i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetToyEntityByPoint(i), e.PlayShowAnim(i))
    }
    jzc(i) {
        i = this.Juu.get(i);
        i && i.SetInfoPanelActive(!1)
    }
}
exports.FloroRanchRandomEventView = FloroRanchRandomEventView;
//# sourceMappingURL=FloroRanchRandomEventView.js.map