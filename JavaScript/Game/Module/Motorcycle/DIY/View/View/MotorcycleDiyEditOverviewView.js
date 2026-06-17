"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyEditOverviewView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    TabComponent_1 = require("../../../../Common/TabComponent/TabComponent"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleDiyEditStickerDecoItem_1 = require("../../Item/MotorcycleDiyEditStickerDecoItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine"),
    MotorcycleDiyPartTabItem_1 = require("../../TabItem/MotorcycleDiyPartTabItem");
class MotorcycleDiyEditOverviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Oyf = void 0, this.tIg = void 0, this.Fyf = [], this
            .iIg = [], this.ebl = void 0, this.rIg = 0, this.IDp = void 0, this.WQp = () => {}, this.nIg = (e,
                t) => {
                return new MotorcycleDiyPartTabItem_1.MotorcycleDiyEditPartTabItem
            }, this.pqe = e => {
                e = this.Fyf[e];
                this.rIg = e.PartId, this.kfo(e.PartId, !0)
            }, this.sIg = () => {
                var e = new MotorcycleDiyEditStickerDecoItem_1.MotorcycleDiyEditStickerDecoItem;
                return e.OnClickToggleBack = this.aIg, e
            }, this.hIg = (e, t) => {
                var i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e.ItemId),
                    r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(t.ItemId);
                return i !== r ? i - r : (i = e.QualityId) !== (r = t.QualityId) ? r - i : (r = e.SortIndex, t
                    .SortIndex - r)
            }, this.aIg = (e, t, i) => {
                var r;
                4 === ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e) ? (t.SetToggleState(0),
                    (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetBanTips(2, e)) &&
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "MotorDIYWarning01", r[0], r[1])) : (this.ebl && this.ebl.SetToggleState(0), this
                    .ebl = t, this.ebl.SetToggleState(1), ModelManager_1.ModelManager.MotorcycleDiyModel
                    .SetSelectStickerInfo(this.rIg, e), this.DB0(), this.kfo(this.rIg, !1))
            }, this.xpt = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [2, UE.UIHorizontalLayout],
            [4, UE.UILoopScrollViewComponent],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        this.rIg = e.PartId, this.IDp = e.LocalPresetData, this.WQp = e.OnEditPresetChanged,
            MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.forEach((e, t) => {
                var i = new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItemData;
                i.OutlookType = 2, i.PartId = e, i.IsShowLine = t !== MotorcycleDiyDefine_1
                    .MOTORCYCLE_DIY_STICKER_PART.length - 1, this.Fyf.push(i)
            }), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetHelpBtnActive(!
                1), this.lqe.SetCloseCallBack(this.xpt), this.Oyf = new TabComponent_1.TabComponent(this
                .GetHorizontalLayout(2)
                .RootUIComp, this.nIg, this.pqe, void 0), this.tIg = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(4), this.GetItem(5)
                .GetOwner(), this.sIg, !0), await this.Oyf.RefreshTabItemAsync(this.Fyf), this.DB0()
    }
    OnBeforeShow() {
        var e = this.rIg - 1;
        this.Oyf.SelectToggleByIndex(e)
    }
    C01(e) {
        return this.Kyf(e)
    }
    Kyf(e) {
        var t = [],
            i = new MotorcycleDiyDefine_1.MotorcycleDiyEditStickerDecoItemData,
            i = (i.Part = e, i.ItemId = 0, i.IsSticker = !0, t.push(i), ModelManager_1.ModelManager
                .MotorcycleDiyModel.GetCanUseStickerIdsInRegion());
        for (const a of i) {
            var r, o, s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(a);
            s && s.PartId === e && (o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(a), r =
                ModelManager_1.ModelManager.MotorcycleDiyModel.HasSticker(a), 0 !== o) && r && ((o =
                    new MotorcycleDiyDefine_1.MotorcycleDiyEditStickerDecoItemData)
                .Part = e, o.ItemId = a, o.QualityId = s.QualityId, o.SortIndex = s.SortIndex, o
                .IsSticker = !0, t.push(o))
        }
        return t
    }
    kfo(e, t) {
        if (t) {
            const i = this.C01(e);
            i.sort(this.hIg), this.tIg.RefreshByData(i, !0, () => {
                this.Xyf(e, i)
            }), void(this.iIg = i)
        } else this.tIg.RefreshByData(this.iIg, !0)
    }
    Xyf(e, t) {
        let i = 0,
            r = 0;
        e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerId(e), 0 !== e && (r = e), e = t
            .find(e => e.ItemId === r);
        e && (i = t.indexOf(e)), this.tIg.IsGridDisplaying(i) || this.tIg.ScrollToGridIndex(i, !1), this.tIg
            .DeselectCurrentGridProxy(), this.tIg.SelectGridProxy(i)
    }
    DB0() {
        var e, t, i = this.IDp,
            r = ModelManager_1.ModelManager.MotorcycleDiyModel;
        let o = !1;
        for ([e, t] of this.Oyf.GetTabItemMap()) {
            var s, a = this.Fyf[e].PartId;
            i ? (s = 0 <= (s = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.indexOf(a)) && s < i.StickerIds
                .length ? i.StickerIds[s] : 0, a = r.GetSelectedStickerId(a) !== s, t
                .SetPresetRedDotVisible(a), a && (o = !0)) : t.SetPresetRedDotVisible(!1)
        }
        this.WQp?.(2, o)
    }
}
exports.MotorcycleDiyEditOverviewView = MotorcycleDiyEditOverviewView;
//# sourceMappingURL=MotorcycleDiyEditOverviewView.js.map
