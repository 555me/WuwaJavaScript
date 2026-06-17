"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyEditStickerTabView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    TabComponent_1 = require("../../../../Common/TabComponent/TabComponent"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    MotorcycleDiyEditPresetPanel_1 = require("../../Item/MotorcycleDiyEditPresetPanel"),
    MotorcycleDiyEditStickerDecoItem_1 = require("../../Item/MotorcycleDiyEditStickerDecoItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine"),
    MotorcycleDiyPartTabItem_1 = require("../../TabItem/MotorcycleDiyPartTabItem"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class MotorcycleDiyEditStickerTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.OnTabCameraClick = () => {}, this.OnSelectItemClick = () => {}, this
            .GetLocalPresetData = () => {}, this.OnEditPresetChanged = () => {}, this.Oyf = void 0, this.Gyf =
            void 0, this.Fyf = [], this.uVf = [], this.ebl = void 0, this.Nyf = 0, this.MDp = void 0, this.Hyf =
            (e, t) => {
                return new MotorcycleDiyPartTabItem_1.MotorcycleDiyEditPartTabItem
            }, this.pqe = e => {
                e = this.Fyf[e];
                this.Nyf = e.PartId, this.kfo(e.PartId, !0), this.OnTabCameraClick?.(this.Nyf)
            }, this.jyf = () => {
                var e = new MotorcycleDiyEditStickerDecoItem_1.MotorcycleDiyEditStickerDecoItem;
                return e.OnClickToggleBack = this.$yf, e
            }, this.Wyf = (e, t) => {
                var i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e.ItemId),
                    r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(t.ItemId);
                return i !== r ? i - r : (i = e.QualityId) !== (r = t.QualityId) ? r - i : (r = e.SortIndex, t
                    .SortIndex - r)
            }, this.Qyf = () => {
                this.kfo(this.Nyf, !1)
            }, this.$yf = (e, t, i) => {
                var r, o, s, a, n = ModelManager_1.ModelManager.MotorcycleDiyModel;
                4 === n.GetStickerState(e) ? (t.SetToggleState(0), (a = n.GetBanTips(2, e)) &&
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "MotorDIYWarning01", a[0], a[1])) : (this.ebl && this.ebl.SetToggleState(0), this
                    .ebl = t, this.ebl.SetToggleState(1), 0 === e ? MotorcycleUiModelUtil_1
                    .MotorcycleUiModelUtil.SetEmptySticker(this.Nyf) : MotorcycleUiModelUtil_1
                    .MotorcycleUiModelUtil.AddMaterialByStickerId(e), n.SetSelectStickerInfo(this.Nyf, e),
                    this.$Qp(), this.OnSelectItemClick?.(2, this.Nyf, e), this.kfo(this.Nyf, !1), a = this
                    .GetItem(7), t = this.GetItem(10), n = this.GetItem(12), r = this.GetButton(9), o = this
                    .GetText(6), s = this.GetText(8), a.SetUIActive(!1), t.SetUIActive(!1), n.SetUIActive(!
                        1), r.RootUIComp.SetUIActive(!1), e <= 0 ? (a = CommonParamById_1
                        .configCommonParamById.GetStringConfig("MotorEmptyStickerName"), t =
                        CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyStickerType"), s
                        .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(s, t), LguiUtil_1.LguiUtil
                        .SetLocalTextNew(o, a)) : (n = ConfigManager_1.ConfigManager.MotorDiyConfig
                        .GetMotorStickerConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(s, n.SubTitle),
                        LguiUtil_1.LguiUtil.SetLocalTextNew(o, n.Title)))
            }, this.QEg = () => {
                var e = {
                    PartId: this.Nyf,
                    LocalPresetData: this.GetLocalPresetData(),
                    OnEditPresetChanged: this.UB0
                };
                UiManager_1.UiManager.OpenView("MotorcycleDiyEditOverviewView", e)
            }, this.UB0 = (e, t) => {
                this.$Qp(), this.OnEditPresetChanged?.(e, t)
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
            [14, this.QEg]
        ]
    }
    async OnBeforeStartAsync() {
        this.Oyf = new TabComponent_1.TabComponent(this.GetHorizontalLayout(0)
                .RootUIComp, this.Hyf, this.pqe, void 0), this.Gyf = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(2), this.GetItem(4)
                .GetOwner(), this.jyf, !0), this.MDp = new MotorcycleDiyEditPresetPanel_1
            .MotorcycleDiyEditPresetPanel, MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.forEach((e, t) => {
                var i = new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItemData;
                i.OutlookType = 2, i.PartId = e, i.IsShowLine = t !== MotorcycleDiyDefine_1
                    .MOTORCYCLE_DIY_STICKER_PART.length - 1, this.Fyf.push(i)
            }), await Promise.all([this.MDp.CreateThenShowByActorAsync(this.GetItem(18)
                .GetOwner()), this.Oyf.RefreshTabItemAsync(this.Fyf)]), this.GetButton(14)
            .RootUIComp.SetUIActive(!0), this.GetItem(17)
            .SetUIActive(!0), this.MDp.SetUiActive(!1)
    }
    OnBeforeShow() {
        this.Nyf = this.ExtraParams ?? 0;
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
    $Qp() {
        var e, t, i = this.GetLocalPresetData(),
            r = ModelManager_1.ModelManager.MotorcycleDiyModel;
        let o = !1;
        for ([e, t] of this.Oyf.GetTabItemMap()) {
            var s, a = this.Fyf[e].PartId;
            i ? (s = 0 <= (s = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.indexOf(a)) && s < i.StickerIds
                .length ? i.StickerIds[s] : 0, a = r.GetSelectedStickerId(a) !== s, t
                .SetPresetRedDotVisible(a), a && (o = !0)) : t.SetPresetRedDotVisible(!1)
        }
        this.OnEditPresetChanged?.(2, o)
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
                .Part = e, o.ItemId = a, o.QualityId = s ? s.QualityId : 0, o.SortIndex = s ? s.SortIndex :
                0, o.IsSticker = !0, t.push(o))
        }
        return t
    }
    kfo(e, t) {
        if (t) {
            const i = this.Kyf(e);
            i.sort(this.Wyf), this.Gyf.RefreshByData(i, !0, () => {
                this.Xyf(e, i)
            }), void(this.uVf = i)
        } else this.Gyf.RefreshByData(this.uVf, !0)
    }
    Xyf(e, t) {
        let i = 0,
            r = 0;
        e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerId(e), 0 !== e && (r = e), e = t
            .find(e => e.ItemId === r);
        e && (i = t.indexOf(e)), this.Gyf.IsGridDisplaying(i) || this.Gyf.ScrollToGridIndex(i, !1), this.Gyf
            .DeselectCurrentGridProxy(), this.Gyf.SelectGridProxy(i)
    }
}
exports.MotorcycleDiyEditStickerTabView = MotorcycleDiyEditStickerTabView;
//# sourceMappingURL=MotorcycleDiyEditStickerTabView.js.map
