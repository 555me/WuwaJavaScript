"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyOverviewView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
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
        super(...arguments), this.lqe = void 0, this.Eyf = void 0, this.eIg = void 0, this.Tyf = [], this.tIg = [], this.ebl = void 0, this.iIg = 0, this.rIg = 0, this.oIg = (e, t) => {
            return new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItem
        }, this.pqe = e => {
            e = this.Tyf[e];
            this.iIg = e.PartId, this.kfo(e.PartId, !0)
        }, this.nIg = () => {
            var e = new MotorcycleDiyStickerDecoItem_1.MotorcycleDiyStickerDecoItem;
            return e.OnClickToggleBack = this.sIg, e
        }, this.aIg = (e, t) => {
            var i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetItemState(this.rIg, e.ItemId),
                r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetItemState(this.rIg, t.ItemId);
            return i !== r ? i - r : (i = e.QualityId) !== (r = t.QualityId) ? r - i : (r = e.SortIndex, t.SortIndex - r)
        }, this.sIg = (i, r, o) => {
            var a, s = ModelManager_1.ModelManager.MotorcycleDiyModel.GetItemState(this.rIg, i);
            if (4 === s) r.SetToggleState(0), (a = ModelManager_1.ModelManager.MotorcycleDiyModel.GetBanTips(this.rIg, i)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning01", a[0], a[1]);
            else {
                this.ebl && this.ebl.SetToggleState(0), this.ebl = r, this.ebl.SetToggleState(1), ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewItem(i) && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateItemNewUnlocked(i, !1), o.SetUIActive(!1)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate);
                let e = !1,
                    t = !1;
                2 === this.rIg ? (ModelManager_1.ModelManager.MotorcycleDiyModel.SetSelectStickerInfo(this.iIg, i), e = ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSticker(this.iIg), t = 0 === i && !e, 2 === s || t ? (a = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(!0), ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorStickerRequest(a, () => {
                    this.kfo(this.iIg, !1)
                })) : this.kfo(this.iIg, !1)) : 3 === this.rIg && (ModelManager_1.ModelManager.MotorcycleDiyModel.SetSelectDecorationInfo(this.iIg, i), e = ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultDecoration(this.iIg), t = 0 === i && !e, 2 === s || t ? (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationIdList(!0), ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorDecorationRequest(r, () => {
                    this.kfo(this.iIg, !1)
                })) : this.kfo(this.iIg, !1))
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
        this.rIg = r, this.iIg = e;
        let o = [],
            a = "MotorcycleDiyStickerPartTab",
            s = "MotorcycleDiyStickerPrePartTab";
        2 === r ? (o = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART, a = "MotorcycleDiyStickerPartTab", s = "MotorcycleDiyStickerPrePartTab") : 3 === r && (o = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART, a = "MotorcycleDiyDecorationPartTab", s = "MotorcycleDiyDecorationPrePartTab"), o.forEach((e, t) => {
            var i = new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItemData;
            i.OutlookType = r, i.PartId = e, i.IsShowLine = t !== o.length - 1, this.Tyf.push(i)
        }), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetHelpBtnActive(!1), this.lqe.SetCloseCallBack(this.xpt), this.Eyf = new TabComponent_1.TabComponent(this.GetHorizontalLayout(2).RootUIComp, this.oIg, this.pqe, void 0), this.eIg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(4), this.GetItem(5).GetOwner(), this.nIg, !0), await this.Eyf.RefreshTabItemAsync(this.Tyf);
        for ([t, i] of this.Eyf.GetTabItemMap()) i.BindRedDot(a, this.Tyf[t].PartId), i.BindPreviewRedDot(s, this.Tyf[t].PartId)
    }
    OnBeforeShow() {
        var e = this.iIg - 1;
        this.Eyf.SelectToggleByIndex(e)
    }
    C01(e) {
        return 2 === this.rIg ? this.Uyf(e) : 3 === this.rIg ? this.FEg(e) : []
    }
    Uyf(e) {
        var t, i, r = [],
            o = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData,
            o = (o.Part = e, o.ItemId = 0, o.IsSticker = !0, r.push(o), ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerId(e)),
            o = (o && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(o), (i = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData).Part = e, i.ItemId = o, i.QualityId = t ? t.QualityId : 0, i.SortIndex = t ? t.SortIndex : 0, i.IsSticker = !0, r.push(i)), ModelManager_1.ModelManager.MotorcycleDiyModel.GetCanUseStickerIdsInRegion());
        for (const n of o) {
            var a, s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(n);
            s && s.PartId === e && 0 !== (a = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(n)) && 1 !== a && ((a = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData).Part = e, a.ItemId = n, a.QualityId = s.QualityId, a.SortIndex = s.SortIndex, a.IsSticker = !0, r.push(a))
        }
        return r
    }
    FEg(e) {
        var t, i, r = [],
            o = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData,
            o = (o.Part = e, o.ItemId = 0, o.IsSticker = !1, r.push(o), ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationId(e)),
            o = (o && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(o), (i = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData).Part = e, i.ItemId = o, i.QualityId = t ? t.QualityId : 0, i.SortIndex = t ? t.SortIndex : 0, i.IsSticker = !1, r.push(i)), ModelManager_1.ModelManager.MotorcycleDiyModel.GetCanUseDecorationsIdsInRegion());
        for (const n of o) {
            var a, s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(n);
            s && s.PartId === e && 0 !== (a = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(n)) && 1 !== a && ((a = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData).Part = e, a.ItemId = n, a.QualityId = s.QualityId, a.SortIndex = s.SortIndex, a.IsSticker = !1, r.push(a))
        }
        return r
    }
    kfo(e, t) {
        if (t) {
            const i = this.C01(e);
            i.sort(this.aIg), this.eIg.RefreshByData(i, !0, () => {
                this.xyf(e, i)
            }), void(this.tIg = i)
        } else this.eIg.RefreshByData(this.tIg, !0)
    }
    xyf(e, t) {
        let i = 0,
            r = 0;
        var o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedItemId(this.rIg, e),
            o = (r = 0 !== o ? o : ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedItemId(this.rIg, e), t.find(e => e.ItemId === r));
        o && (i = t.indexOf(o)), this.eIg.IsGridDisplaying(i) || this.eIg.ScrollToGridIndex(i, !1), this.eIg.DeselectCurrentGridProxy(), this.eIg.SelectGridProxy(i)
    }
}
exports.MotorcycleDiyOverviewView = MotorcycleDiyOverviewView;
//# sourceMappingURL=MotorcycleDiyOverviewView.js.map