"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyOverviewView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    TabComponent_1 = require("../../../../Common/TabComponent/TabComponent"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleDiyStickerDecoItem_1 = require("../../Item/MotorcycleDiyStickerDecoItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine"),
    MotorcycleDiyPartTabItem_1 = require("../../TabItem/MotorcycleDiyPartTabItem");
class MotorcycleDiyOverviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Oyf = void 0, this.tIg = void 0, this.Fyf = [], this
            .iIg = [], this.ebl = void 0, this.rIg = 0, this.oIg = 0, this.nIg = (e, t) => {
                return new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItem
            }, this.pqe = e => {
                e = this.Fyf[e];
                this.rIg = e.PartId, this.kfo(e.PartId, !0)
            }, this.sIg = () => {
                var e = new MotorcycleDiyStickerDecoItem_1.MotorcycleDiyStickerDecoItem;
                return e.OnClickToggleBack = this.aIg, e
            }, this.hIg = (e, t) => {
                var i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetItemState(this.oIg, e.ItemId),
                    r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetItemState(this.oIg, t.ItemId);
                return i !== r ? i - r : (i = ModelManager_1.ModelManager.MotorcycleDiyModel
                    .CheckRedDotInViewOpenCache(e.ItemId) ? 1 : 0) != (r = ModelManager_1.ModelManager
                    .MotorcycleDiyModel.CheckRedDotInViewOpenCache(t.ItemId) ? 1 : 0) ? r - i : (r = e
                    .QualityId) !== (i = t.QualityId) ? i - r : (i = e.SortIndex, t.SortIndex - i)
            }, this.aIg = (i, r, e) => {
                var o, a = ModelManager_1.ModelManager.MotorcycleDiyModel.GetItemState(this.oIg, i);
                if (4 === a) r.SetToggleState(0), (o = ModelManager_1.ModelManager.MotorcycleDiyModel
                        .GetBanTips(this.oIg, i)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("MotorDIYWarning01", o[0], o[1]);
                else {
                    this.ebl && this.ebl.SetToggleState(0), this.ebl = r, this.ebl.SetToggleState(1);
                    let e = !1,
                        t = !1;
                    2 === this.oIg ? (ModelManager_1.ModelManager.MotorcycleDiyModel.SetSelectStickerInfo(this
                            .rIg, i), e = ModelManager_1.ModelManager.MotorcycleDiyModel
                        .IsEquipDefaultSticker(this.rIg), t = 0 === i && !e, 2 === a || t ? (o =
                            ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(!0),
                            ControllerHolder_1.ControllerHolder.MotorcycleDiyController
                            .EquipMotorStickerRequest(o, () => {
                                this.kfo(this.rIg, !1)
                            })) : this.kfo(this.rIg, !1)) : 3 === this.oIg && (ModelManager_1.ModelManager
                        .MotorcycleDiyModel.SetSelectDecorationInfo(this.rIg, i), e = ModelManager_1
                        .ModelManager.MotorcycleDiyModel.IsEquipDefaultDecoration(this.rIg), t = 0 === i &&
                        !e, 2 === a || t ? (r = ModelManager_1.ModelManager.MotorcycleDiyModel
                            .GetSelectedDecorationIdList(!0), ControllerHolder_1.ControllerHolder
                            .MotorcycleDiyController.EquipMotorDecorationRequest(r, () => {
                                this.kfo(this.rIg, !1)
                            })) : this.kfo(this.rIg, !1))
                }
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
        const r = e[0];
        var t, i, e = e[1];
        this.oIg = r, this.rIg = e;
        let o = [],
            a = "MotorcycleDiyStickerPartTab",
            s = "MotorcycleDiyStickerPrePartTab";
        2 === r ? (o = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART, a = "MotorcycleDiyStickerPartTab", s =
            "MotorcycleDiyStickerPrePartTab") : 3 === r && (o = MotorcycleDiyDefine_1
            .MOTORCYCLE_DIY_DECORATION_PART, a = "MotorcycleDiyDecorationPartTab", s =
            "MotorcycleDiyDecorationPrePartTab"), o.forEach((e, t) => {
            var i = new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItemData;
            i.OutlookType = r, i.PartId = e, i.IsShowLine = t !== o.length - 1, this.Fyf.push(i)
        }), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetHelpBtnActive(!
            1), this.lqe.SetCloseCallBack(this.xpt), this.Oyf = new TabComponent_1.TabComponent(this
            .GetHorizontalLayout(2)
            .RootUIComp, this.nIg, this.pqe, void 0), this.tIg = new LoopScrollView_1.LoopScrollView(this
            .GetLoopScrollViewComponent(4), this.GetItem(5)
            .GetOwner(), this.sIg, !0), await this.Oyf.RefreshTabItemAsync(this.Fyf);
        for ([t, i] of this.Oyf.GetTabItemMap()) i.BindRedDot(a, this.Fyf[t].PartId), i.BindPreviewRedDot(s,
            this.Fyf[t].PartId)
    }
    OnBeforeShow() {
        var e = this.rIg - 1;
        this.Oyf.SelectToggleByIndex(e)
    }
    C01(e) {
        return 2 === this.oIg ? this.Kyf(e) : 3 === this.oIg ? this.NEg(e) : []
    }
    Kyf(e) {
        var t, i, r = [],
            o = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData,
            o = (o.Part = e, o.ItemId = 0, o.IsSticker = !0, r.push(o), ModelManager_1.ModelManager
                .MotorcycleDiyModel.GetEquippedStickerId(e)),
            o = (o && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(o), (i =
                        new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData)
                    .Part = e, i.ItemId = o, i.QualityId = t ? t.QualityId : 0, i.SortIndex = t ? t.SortIndex :
                    0, i.IsSticker = !0, r.push(i)), ModelManager_1.ModelManager.MotorcycleDiyModel
                .GetCanUseStickerIdsInRegion());
        for (const n of o) {
            var a, s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(n);
            s && s.PartId === e && 0 !== (a = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(
                n)) && 1 !== a && ((a = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData)
                    .Part = e, a.ItemId = n, a.QualityId = s.QualityId, a.SortIndex = s.SortIndex, a
                    .IsSticker = !0, r.push(a))
        }
        return r
    }
    NEg(e) {
        var t, i, r = [],
            o = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData,
            o = (o.Part = e, o.ItemId = 0, o.IsSticker = !1, r.push(o), ModelManager_1.ModelManager
                .MotorcycleDiyModel.GetEquippedDecorationId(e)),
            o = (o && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(o), (i =
                        new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData)
                    .Part = e, i.ItemId = o, i.QualityId = t ? t.QualityId : 0, i.SortIndex = t ? t.SortIndex :
                    0, i.IsSticker = !1, r.push(i)), ModelManager_1.ModelManager.MotorcycleDiyModel
                .GetCanUseDecorationsIdsInRegion());
        for (const n of o) {
            var a, s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(n);
            s && s.PartId === e && 0 !== (a = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(
                n)) && 1 !== a && ((a = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData)
                .Part = e, a.ItemId = n, a.QualityId = s.QualityId, a.SortIndex = s.SortIndex, a
                .IsSticker = !1, r.push(a))
        }
        return r
    }
    kfo(e, t) {
        if (t) {
            ModelManager_1.ModelManager.MotorcycleDiyModel.CollectRedDotOnViewOpen(this.oIg, e);
            const i = this.C01(e);
            i.sort(this.hIg), this.tIg.RefreshByData(i, !0, () => {
                this.Xyf(e, i)
            }), void(this.iIg = i)
        } else this.tIg.RefreshByData(this.iIg, !0)
    }
    Xyf(e, t) {
        let i = 0,
            r = 0;
        var o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedItemId(this.oIg, e),
            o = (r = 0 !== o ? o : ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedItemId(this.oIg,
                e), t.find(e => e.ItemId === r));
        o && (i = t.indexOf(o)), this.tIg.IsGridDisplaying(i) || this.tIg.ScrollToGridIndex(i, !1), this.tIg
            .DeselectCurrentGridProxy(), this.tIg.SelectGridProxy(i)
    }
}
exports.MotorcycleDiyOverviewView = MotorcycleDiyOverviewView;
//# sourceMappingURL=MotorcycleDiyOverviewView.js.map
