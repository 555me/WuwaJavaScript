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
        super(...arguments), this.OnTabCameraClick = () => {}, this.OnSelectItemClick = () => {}, this.Oyf =
            void 0, this.Gyf = void 0, this.Fyf = [], this.uVf = [], this.ebl = void 0, this.Nyf = 0, this.Uou =
            0, this.Hyf = (e, i) => {
                return new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItem
            }, this.pqe = e => {
                e = this.Fyf[e];
                ModelManager_1.ModelManager.MotorcycleDiyModel.CollectRedDotOnViewOpen(2, e.PartId), this.Nyf =
                    e.PartId, this.kfo(e.PartId, !0), this.OnTabCameraClick?.(this.Nyf)
            }, this.jyf = () => {
                var e = new MotorcycleDiyStickerDecoItem_1.MotorcycleDiyStickerDecoItem;
                return e.OnClickToggleBack = this.$yf, e
            }, this.Wyf = (e, i) => {
                var t = this.tYp(e),
                    r = this.tYp(i);
                return t !== r ? t - r : (t = e.QualityId) !== (r = i.QualityId) ? r - t : (r = e.SortIndex, i
                    .SortIndex - r)
            }, this.Qyf = () => {
                ModelManager_1.ModelManager.MotorcycleDiyModel.CollectRedDotOnViewOpen(2, this.Nyf), this.kfo(
                    this.Nyf, !1)
            }, this.$yf = (e, i, t) => {
                var r, o, s, a, n, h, l, c, M = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(
                    e);
                4 === M ? (i.SetToggleState(0), (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetBanTips(
                        2, e)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("MotorDIYWarning01", r[0], r[1])) : (this.ebl && this.ebl
                    .SetToggleState(0), this.ebl = i, this.ebl.SetToggleState(1), this.UiViewSequence
                    .StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequencePurely("Switch"), 0 ===
                    e ? MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetEmptySticker(this.Nyf) :
                    MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.AddMaterialByStickerId(e), r =
                    ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSticker(this.Nyf), i =
                    0 === e && !r, ModelManager_1.ModelManager.MotorcycleDiyModel.SetSelectStickerInfo(this
                        .Nyf, e), 2 !== M && !i || (r = ModelManager_1.ModelManager.MotorcycleDiyModel
                        .GetSelectedStickerIdList(!0), ControllerHolder_1.ControllerHolder
                        .MotorcycleDiyController.EquipMotorStickerRequest(r)), this.OnSelectItemClick?.(2,
                        this.Nyf, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .MotorDiyInfoRedDotUpdate), this.kfo(this.Nyf, !1), i = this.GetItem(7), r = this
                    .GetItem(10), o = this.GetItem(12), s = this.GetText(11), a = this.GetButton(9), n =
                    this.GetText(13), h = this.GetText(6), c = this.GetText(8), i.SetUIActive(!1), r
                    .SetUIActive(!1), o.SetUIActive(!1), a.RootUIComp.SetUIActive(!1), e <= 0 ? (i =
                        CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyStickerName"),
                        l = CommonParamById_1.configCommonParamById.GetStringConfig(
                        "MotorEmptyStickerType"), c.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(c,
                            l), LguiUtil_1.LguiUtil.SetLocalTextNew(h, i)) : (l = ConfigManager_1
                        .ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e), LguiUtil_1.LguiUtil
                        .SetLocalTextNew(c, l.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(h, l.Title),
                        this.GetItem(7)
                        .SetUIActive(3 === M), (i = l.ItemAccess[0]) && (e = ConfigManager_1.ConfigManager
                            .SkipInterfaceConfig.GetAccessPathConfig(i), this.Uou = i, c = e.SkipName, a
                            .RootUIComp.SetUIActive(-1 !== c && 3 === M), o.SetUIActive(3 === M), r
                            .SetUIActive(-1 === c && 3 === M), LguiUtil_1.LguiUtil.SetLocalTextNew(s, e
                                .Description), LguiUtil_1.LguiUtil.SetLocalTextNew(n, e.Description))))
            }, this.pmf = () => {
                this.Uou <= 0 || SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Uou)
            }, this.QEg = () => {
                var e = [];
                e.push(2), e.push(this.Nyf), UiManager_1.UiManager.OpenView("MotorcycleDiyOverviewView", e)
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
            [14, UE.UIButtonComponent],
            [17, UE.UIItem],
            [18, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.pmf],
            [14, this.QEg]
        ]
    }
    async OnBeforeStartAsync() {
        var e, i;
        this.Nyf = this.ExtraParams ?? 0, this.Oyf = new TabComponent_1.TabComponent(this.GetHorizontalLayout(0)
            .RootUIComp, this.Hyf, this.pqe, void 0), this.Gyf = new LoopScrollView_1.LoopScrollView(this
            .GetLoopScrollViewComponent(2), this.GetItem(4)
            .GetOwner(), this.jyf, !0), MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.forEach((e,
        i) => {
            var t = new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItemData;
            t.OutlookType = 2, t.PartId = e, t.IsShowLine = i !== MotorcycleDiyDefine_1
                .MOTORCYCLE_DIY_STICKER_PART.length - 1, this.Fyf.push(t)
        }), await this.Oyf.RefreshTabItemAsync(this.Fyf);
        for ([e, i] of this.Oyf.GetTabItemMap()) i.BindRedDot("MotorcycleDiyStickerPartTab", this.Fyf[e]
            .PartId), i.BindPreviewRedDot("MotorcycleDiyStickerPrePartTab", this.Fyf[e].PartId);
        this.GetButton(14)
            .RootUIComp.SetUIActive(!0), this.GetItem(17)
            .SetUIActive(!0), this.GetItem(18)
            .SetUIActive(!1)
    }
    OnBeforeShow() {
        var e = 0 < this.Nyf ? this.Nyf - 1 : 0;
        this.Oyf.SelectToggleByIndex(e, !0)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.Qyf)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.Qyf)
    }
    RefreshItemScrollView() {
        void 0 !== this.Gyf && this.kfo(this.Nyf, !0)
    }
    Kyf(e) {
        var i, t, r = [],
            o = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData,
            o = (o.Part = e, o.ItemId = 0, o.IsSticker = !0, r.push(o), ModelManager_1.ModelManager
                .MotorcycleDiyModel.GetEquippedStickerId(e)),
            o = (o && (i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(o), (t =
                        new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData)
                    .Part = e, t.ItemId = o, t.QualityId = i ? i.QualityId : 0, t.SortIndex = i ? i.SortIndex :
                    0, t.IsSticker = !0, r.push(t)), ModelManager_1.ModelManager.MotorcycleDiyModel
                .GetCanUseStickerIdsInRegion());
        for (const n of o) {
            var s, a = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(n);
            a && a.PartId === e && 0 !== (s = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(
                n)) && 1 !== s && ((s = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData)
                    .Part = e, s.ItemId = n, s.QualityId = a ? a.QualityId : 0, s.SortIndex = a ? a.SortIndex :
                    0, s.IsSticker = !0, r.push(s))
        }
        return r
    }
    tYp(e) {
        var i;
        return 0 === e.ItemId ? 0 : 1 === (i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e
            .ItemId)) ? 1 : ModelManager_1.ModelManager.MotorcycleDiyModel.CheckRedDotInViewOpenCache(e
            .ItemId) ? 2 : 2 === i ? 3 : 3 === i ? 4 : 4 === i ? 5 : 6
    }
    kfo(e, i) {
        if (i) {
            const t = this.Kyf(e);
            t.sort(this.Wyf), this.Gyf.RefreshByData(t, !0, () => {
                this.Xyf(e, t)
            }), void(this.uVf = t)
        } else this.Gyf.RefreshByData(this.uVf, !0)
    }
    Xyf(e, i) {
        let t = 0,
            r = 0;
        var o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerId(e),
            o = (r = 0 !== o ? o : ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerId(e), i
                .find(e => e.ItemId === r));
        o && (t = i.indexOf(o)), this.Gyf.IsGridDisplaying(t) || this.Gyf.ScrollToGridIndex(t, !1), this.Gyf
            .DeselectCurrentGridProxy(), this.Gyf.SelectGridProxy(t)
    }
}
exports.MotorcycleDiyStickerTabView = MotorcycleDiyStickerTabView;
//# sourceMappingURL=MotorcycleDiyStickerTabView.js.map
