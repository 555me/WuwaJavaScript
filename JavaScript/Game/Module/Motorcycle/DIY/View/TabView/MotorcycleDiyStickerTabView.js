"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyStickerTabView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    TabComponent_1 = require("../../../../Common/TabComponent/TabComponent"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    MotorcycleDiyStickerDecoItem_1 = require("../../Item/MotorcycleDiyStickerDecoItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine"),
    MotorcycleDiyPartTabItem_1 = require("../../TabItem/MotorcycleDiyPartTabItem");
class MotorcycleDiyStickerTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.OnTabCameraClick = void 0, this.Eyf = void 0, this.Iyf = void 0, this.Tyf = [], this._8f = [], this.ebl = void 0, this.byf = 0, this.Uou = 0, this.Ryf = (e, i) => {
            return new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItem
        }, this.pqe = e => {
            e = this.Tyf[e];
            this.byf = e.PartId, this.kfo(e.PartId, !0), this.OnTabCameraClick?.(this.byf)
        }, this.Lyf = () => {
            var e = new MotorcycleDiyStickerDecoItem_1.MotorcycleDiyStickerDecoItem;
            return e.OnClickToggleBack = this.Pyf, e
        }, this.Ayf = (e, i) => {
            var t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e.ItemId),
                r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(i.ItemId);
            return t !== r ? t - r : (t = e.QualityId) !== (r = i.QualityId) ? r - t : (r = e.SortIndex, i.SortIndex - r)
        }, this.Dyf = () => {
            this.kfo(this.byf, !1)
        }, this.Pyf = (e, i, t) => {
            var r, o, a, s, n, h, l, c = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e);
            4 === c ? (i.SetToggleState(0), (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetBanTips(2, e)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning01", r[0], r[1])) : (this.ebl && this.ebl.SetToggleState(0), this.ebl = i, this.ebl.SetToggleState(1), this.UiViewSequence.StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequencePurely("Switch"), 0 === e ? MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetEmptySticker(this.byf) : MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.AddMaterialByStickerId(e), r = ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSticker(this.byf), i = 0 === e && !r, ModelManager_1.ModelManager.MotorcycleDiyModel.SetSelectStickerInfo(this.byf, e), 2 !== c && !i || (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(!0), ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorStickerRequest(r)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyOnSelectToggleClick, 2, this.byf, e), ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewItem(e) && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateItemNewUnlocked(e, !1), t.SetUIActive(!1)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate), this.kfo(this.byf, !1), i = this.GetItem(7), r = this.GetItem(10), t = this.GetItem(12), o = this.GetText(11), a = this.GetButton(9), s = this.GetText(13), n = this.GetText(6), l = this.GetText(8), i.SetUIActive(!1), r.SetUIActive(!1), t.SetUIActive(!1), a.RootUIComp.SetUIActive(!1), e <= 0 ? (i = CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyStickerName"), h = CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyStickerType"), l.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(l, h), LguiUtil_1.LguiUtil.SetLocalTextNew(n, i)) : (h = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(l, h.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(n, h.Title), this.GetItem(7).SetUIActive(3 === c), (i = h.ItemAccess[0]) && (e = ConfigManager_1.ConfigManager.SkipInterfaceConfig.GetAccessPathConfig(i), this.Uou = i, l = e.SkipName, a.RootUIComp.SetUIActive(-1 !== l && 3 === c), t.SetUIActive(3 === c), r.SetUIActive(-1 === l && 3 === c), LguiUtil_1.LguiUtil.SetLocalTextNew(o, e.Description), LguiUtil_1.LguiUtil.SetLocalTextNew(s, e.Description))))
        }, this.rmf = () => {
            this.Uou <= 0 || SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Uou)
        }, this.WEg = () => {
            var e = [];
            e.push(2), e.push(this.byf), UiManager_1.UiManager.OpenView("MotorcycleDiyOverviewView", e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [9, this.rmf],
            [14, this.WEg]
        ]
    }
    async OnBeforeStartAsync() {
        var e, i;
        this.byf = this.ExtraParams ?? 0, this.Eyf = new TabComponent_1.TabComponent(this.GetHorizontalLayout(0).RootUIComp, this.Ryf, this.pqe, void 0), this.Iyf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this.GetItem(4).GetOwner(), this.Lyf, !0), MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.forEach((e, i) => {
            var t = new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItemData;
            t.OutlookType = 2, t.PartId = e, t.IsShowLine = i !== MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.length - 1, this.Tyf.push(t)
        }), await this.Eyf.RefreshTabItemAsync(this.Tyf);
        for ([e, i] of this.Eyf.GetTabItemMap()) i.BindRedDot("MotorcycleDiyStickerPartTab", this.Tyf[e].PartId), i.BindPreviewRedDot("MotorcycleDiyStickerPrePartTab", this.Tyf[e].PartId);
        this.GetButton(14).RootUIComp.SetUIActive(!0)
    }
    OnBeforeShow() {
        var e = 0 < this.byf ? this.byf - 1 : 0;
        this.Eyf.SelectToggleByIndex(e, !0)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.Dyf)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.Dyf)
    }
    RefreshItemScrollView() {
        void 0 !== this.Iyf && this.kfo(this.byf, !0)
    }
    Uyf(e) {
        var i, t, r = [],
            o = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData,
            o = (o.Part = e, o.ItemId = 0, o.IsSticker = !0, r.push(o), ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerId(e)),
            o = (o && (i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(o), (t = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData).Part = e, t.ItemId = o, t.QualityId = i ? i.QualityId : 0, t.SortIndex = i ? i.SortIndex : 0, t.IsSticker = !0, r.push(t)), ModelManager_1.ModelManager.MotorcycleDiyModel.GetCanUseStickerIdsInRegion());
        for (const n of o) {
            var a, s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(n);
            s && s.PartId === e && 0 !== (a = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(n)) && 1 !== a && ((a = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData).Part = e, a.ItemId = n, a.QualityId = s ? s.QualityId : 0, a.SortIndex = s ? s.SortIndex : 0, a.IsSticker = !0, r.push(a))
        }
        return r
    }
    kfo(e, i) {
        if (i) {
            const t = this.Uyf(e);
            t.sort(this.Ayf), this.Iyf.RefreshByData(t, !0, () => {
                this.xyf(e, t)
            }), void(this._8f = t)
        } else this.Iyf.RefreshByData(this._8f, !0)
    }
    xyf(e, i) {
        let t = 0,
            r = 0;
        var o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerId(e),
            o = (r = 0 !== o ? o : ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerId(e), i.find(e => e.ItemId === r));
        o && (t = i.indexOf(o)), this.Iyf.IsGridDisplaying(t) || this.Iyf.ScrollToGridIndex(t, !1), this.Iyf.DeselectCurrentGridProxy(), this.Iyf.SelectGridProxy(t)
    }
}
exports.MotorcycleDiyStickerTabView = MotorcycleDiyStickerTabView;
//# sourceMappingURL=MotorcycleDiyStickerTabView.js.map