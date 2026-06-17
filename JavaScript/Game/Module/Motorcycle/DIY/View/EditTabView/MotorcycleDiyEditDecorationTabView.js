"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyEditDecorationTabView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../Ui/Base/UiTabViewBase"),
    TabComponent_1 = require("../../../../Common/TabComponent/TabComponent"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    MotorcycleDiyEditPresetPanel_1 = require("../../Item/MotorcycleDiyEditPresetPanel"),
    MotorcycleDiyEditStickerDecoItem_1 = require("../../Item/MotorcycleDiyEditStickerDecoItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine"),
    MotorcycleDiyPartTabItem_1 = require("../../TabItem/MotorcycleDiyPartTabItem");
class MotorcycleDiyEditDecorationTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.OnTabCameraClick = () => {}, this.OnSelectItemClick = () => {}, this
            .GetLocalPresetData = () => {}, this.OnEditPresetChanged = () => {}, this.Oyf = void 0, this.UEg =
            void 0, this.Fyf = [], this.xEg = [], this.ebl = void 0, this.BEg = 0, this.MDp = void 0, this.kEg =
            (e, t) => {
                return new MotorcycleDiyPartTabItem_1.MotorcycleDiyEditPartTabItem
            }, this.pqe = e => {
                e = this.Fyf[e];
                this.BEg = e.PartId, this.kfo(e.PartId, !0), this.OnTabCameraClick?.(this.BEg)
            }, this.qEg = () => {
                var e = new MotorcycleDiyEditStickerDecoItem_1.MotorcycleDiyEditStickerDecoItem;
                return e.OnClickToggleBack = this.OEg, e
            }, this.GEg = (e, t) => {
                var i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(e.ItemId),
                    o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(t.ItemId);
                return i !== o ? i - o : (i = e.QualityId) !== (o = t.QualityId) ? o - i : (o = e.SortIndex, t
                    .SortIndex - o)
            }, this.FEg = () => {
                this.kfo(this.BEg, !1)
            }, this.OEg = (e, t, i) => {
                var o, r, s, n, a = ModelManager_1.ModelManager.MotorcycleDiyModel;
                4 === a.GetDecorationState(e) ? (t.SetToggleState(0), (n = a.GetBanTips(3, e)) &&
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "MotorDIYWarning01", n[0], n[1])) : (this.ebl && this.ebl.SetToggleState(0), this
                    .ebl = t, this.ebl.SetToggleState(1), 0 === e ? MotorcycleUiModelUtil_1
                    .MotorcycleUiModelUtil.SetEmptyDecoration(this.BEg) : MotorcycleUiModelUtil_1
                    .MotorcycleUiModelUtil.AddDecoration(e), a.SetSelectDecorationInfo(this.BEg, e), this
                    .jQp(), this.OnSelectItemClick?.(3, this.BEg, e), this.kfo(this.BEg, !1), n = this
                    .GetItem(7), t = this.GetItem(10), a = this.GetItem(12), o = this.GetButton(9), r = this
                    .GetText(6), s = this.GetText(8), n.SetUIActive(!1), t.SetUIActive(!1), a.SetUIActive(!
                        1), o.RootUIComp.SetUIActive(!1), e <= 0 ? (n = CommonParamById_1
                        .configCommonParamById.GetStringConfig("MotorEmptyDecorationName"), s.SetUIActive(!
                            1), LguiUtil_1.LguiUtil.SetLocalTextNew(r, n)) : (s.SetUIActive(!0), t =
                        ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e), LguiUtil_1
                        .LguiUtil.SetLocalTextNew(s, t.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(r, t
                            .Title)))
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
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Oyf = new TabComponent_1.TabComponent(this.GetHorizontalLayout(0)
                .RootUIComp, this.kEg, this.pqe, void 0), this.UEg = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(2), this.GetItem(4)
                .GetOwner(), this.qEg, !0), this.MDp = new MotorcycleDiyEditPresetPanel_1
            .MotorcycleDiyEditPresetPanel, MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.forEach((e,
                t) => {
                    var i = new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItemData;
                    i.OutlookType = 3, i.PartId = e, i.IsShowLine = t !== MotorcycleDiyDefine_1
                        .MOTORCYCLE_DIY_DECORATION_PART.length - 1, this.Fyf.push(i)
                }), await Promise.all([this.MDp.CreateThenShowByActorAsync(this.GetItem(18)
                .GetOwner()), this.Oyf.RefreshTabItemAsync(this.Fyf)]), this.GetButton(14)
            .RootUIComp.SetUIActive(!1), this.GetItem(17)
            .SetUIActive(!0), this.MDp.SetUiActive(!1)
    }
    OnBeforeShow() {
        this.BEg = this.ExtraParams ?? 0;
        var e = 0 < this.BEg ? this.BEg - 1 : 0;
        this.Oyf.SelectToggleByIndex(e, !0)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.FEg)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.FEg)
    }
    RefreshItemScrollView() {
        void 0 !== this.UEg && this.kfo(this.BEg, !0)
    }
    jQp() {
        var e, t, i = this.GetLocalPresetData(),
            o = ModelManager_1.ModelManager.MotorcycleDiyModel;
        let r = !1;
        for ([e, t] of this.Oyf.GetTabItemMap()) {
            var s, n = this.Fyf[e].PartId;
            i ? (s = 0 <= (s = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.indexOf(n)) && s < i
                .DecorateIds.length ? i.DecorateIds[s] : 0, n = o.GetSelectedDecorationId(n) !== s, t
                .SetPresetRedDotVisible(n), n && (r = !0)) : t.SetPresetRedDotVisible(!1)
        }
        this.OnEditPresetChanged?.(3, r)
    }
    NEg(e) {
        var t = [],
            i = new MotorcycleDiyDefine_1.MotorcycleDiyEditStickerDecoItemData,
            i = (i.Part = e, t.push(i), ModelManager_1.ModelManager.MotorcycleDiyModel
                .GetCanUseDecorationsIdsInRegion());
        for (const n of i) {
            var o, r, s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(n);
            s && s.PartId === e && (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(n),
                o = ModelManager_1.ModelManager.MotorcycleDiyModel.HasDecoration(n), 0 !== r) && o && ((r =
                    new MotorcycleDiyDefine_1.MotorcycleDiyEditStickerDecoItemData)
                .Part = e, r.ItemId = n, r.QualityId = s.QualityId, r.SortIndex = s.SortIndex, t.push(r))
        }
        return t
    }
    kfo(e, t) {
        if (t) {
            const i = this.NEg(e);
            i.sort(this.GEg), this.UEg.RefreshByData(i, !0, () => {
                this.Xyf(e, i)
            }), void(this.xEg = i)
        } else this.UEg.RefreshByData(this.xEg, !0)
    }
    Xyf(e, t) {
        let i = 0,
            o = 0;
        e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationId(e), 0 !== e && (o = e), e = t
            .find(e => e.ItemId === o);
        e && (i = t.indexOf(e)), this.UEg.IsGridDisplaying(i) || this.UEg.ScrollToGridIndex(i, !1), this.UEg
            .DeselectCurrentGridProxy(), this.UEg.SelectGridProxy(i)
    }
}
exports.MotorcycleDiyEditDecorationTabView = MotorcycleDiyEditDecorationTabView;
//# sourceMappingURL=MotorcycleDiyEditDecorationTabView.js.map
