"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyDecorationTabView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../Ui/Base/UiTabViewBase"),
    TabComponent_1 = require("../../../../Common/TabComponent/TabComponent"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    MotorcycleDiyStickerDecoItem_1 = require("../../Item/MotorcycleDiyStickerDecoItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine"),
    MotorcycleDiyPartTabItem_1 = require("../../TabItem/MotorcycleDiyPartTabItem");
class MotorcycleDiyDecorationTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.OnTabCameraClick = () => {}, this.OnSelectItemClick = () => {}, this.Oyf =
            void 0, this.UEg = void 0, this.Fyf = [], this.xEg = [], this.ebl = void 0, this.BEg = 0, this.Uou =
            0, this.kEg = (e, t) => {
                return new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItem
            }, this.pqe = e => {
                e = this.Fyf[e];
                this.BEg = e.PartId, this.kfo(e.PartId, !0), this.OnTabCameraClick?.(this.BEg)
            }, this.qEg = () => {
                var e = new MotorcycleDiyStickerDecoItem_1.MotorcycleDiyStickerDecoItem;
                return e.OnClickToggleBack = this.OEg, e
            }, this.GEg = (e, t) => {
                var i = this.eYp(e),
                    r = this.eYp(t);
                return i !== r ? i - r : (i = e.QualityId) !== (r = t.QualityId) ? r - i : (r = e.SortIndex, t
                    .SortIndex - r)
            }, this.FEg = () => {
                ModelManager_1.ModelManager.MotorcycleDiyModel.CollectRedDotOnViewOpen(3), this.kfo(this.BEg, !
                    1)
            }, this.OEg = (e, t, i) => {
                var r, o, s, a, n, h, l, c = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(
                    e);
                4 === c ? (t.SetToggleState(0), (r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetBanTips(
                        3, e)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("MotorDIYWarning01", r[0], r[1])) : (this.ebl && this.ebl
                    .SetToggleState(0), this.ebl = t, this.ebl.SetToggleState(1), this.UiViewSequence
                    .StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequencePurely("Switch"), 0 ===
                    e ? MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetEmptyDecoration(this.BEg) :
                    MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.AddDecoration(e), r = ModelManager_1
                    .ModelManager.MotorcycleDiyModel.IsEquipDefaultDecoration(this.BEg), t = 0 === e && !r,
                    ModelManager_1.ModelManager.MotorcycleDiyModel.SetSelectDecorationInfo(this.BEg, e),
                    2 !== c && !t || (r = ModelManager_1.ModelManager.MotorcycleDiyModel
                        .GetSelectedDecorationIdList(!0), ControllerHolder_1.ControllerHolder
                        .MotorcycleDiyController.EquipMotorDecorationRequest(r)), this.OnSelectItemClick?.(
                        3, this.BEg, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .MotorDiyInfoRedDotUpdate), this.kfo(this.BEg, !1), t = this.GetItem(7), r = this
                    .GetItem(10), o = this.GetItem(12), s = this.GetText(11), a = this.GetButton(9), n =
                    this.GetText(13), l = this.GetText(6), h = this.GetText(8), t.SetUIActive(!1), r
                    .SetUIActive(!1), o.SetUIActive(!1), a.RootUIComp.SetUIActive(!1), e <= 0 ? (t =
                        CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyDecorationName"),
                        h.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(l, t)) : (h.SetUIActive(!0),
                        t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e),
                        LguiUtil_1.LguiUtil.SetLocalTextNew(h, t.SubTitle), LguiUtil_1.LguiUtil
                        .SetLocalTextNew(l, t.Title), this.GetItem(7)
                        .SetUIActive(3 === c), (e = t.ItemAccess[0]) && (h = ConfigManager_1.ConfigManager
                            .SkipInterfaceConfig.GetAccessPathConfig(e), this.Uou = e, l = h.SkipName, a
                            .RootUIComp.SetUIActive(-1 !== l && 3 === c), o.SetUIActive(3 === c), r
                            .SetUIActive(-1 === l && 3 === c), LguiUtil_1.LguiUtil.SetLocalTextNew(s, h
                                .Description), LguiUtil_1.LguiUtil.SetLocalTextNew(n, h.Description))))
            }, this.pmf = () => {
                this.Uou <= 0 || SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Uou)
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
        ], this.BtnBindInfo = [
            [9, this.pmf]
        ]
    }
    async OnBeforeStartAsync() {
        var e, t;
        this.BEg = this.ExtraParams ?? 0, this.Oyf = new TabComponent_1.TabComponent(this.GetHorizontalLayout(0)
            .RootUIComp, this.kEg, this.pqe, void 0), this.UEg = new LoopScrollView_1.LoopScrollView(this
            .GetLoopScrollViewComponent(2), this.GetItem(4)
            .GetOwner(), this.qEg, !0), MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.forEach((e,
            t) => {
                var i = new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItemData;
                i.OutlookType = 3, i.PartId = e, i.IsShowLine = t !== MotorcycleDiyDefine_1
                    .MOTORCYCLE_DIY_DECORATION_PART.length - 1, this.Fyf.push(i)
            }), await this.Oyf.RefreshTabItemAsync(this.Fyf);
        for ([e, t] of this.Oyf.GetTabItemMap()) t.BindRedDot("MotorcycleDiyDecorationPartTab", this.Fyf[e]
            .PartId), t.BindPreviewRedDot("MotorcycleDiyDecorationPrePartTab", this.Fyf[e].PartId);
        this.GetButton(14)
            .RootUIComp.SetUIActive(!1), this.GetItem(16)
            .SetUIActive(!1), this.GetItem(15)
            .SetUIActive(!0), this.GetItem(17)
            .SetUIActive(!0), this.GetItem(18)
            .SetUIActive(!1)
    }
    OnBeforeShow() {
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
    NEg(e) {
        var t, i, r = [],
            o = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData,
            o = (o.Part = e, r.push(o), ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationId(
                e)),
            o = (o && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(o), (i =
                        new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData)
                    .Part = e, i.ItemId = o, i.QualityId = t ? t.QualityId : 0, i.SortIndex = t ? t.SortIndex :
                    0, r.push(i)), ModelManager_1.ModelManager.MotorcycleDiyModel
                .GetCanUseDecorationsIdsInRegion());
        for (const n of o) {
            var s, a = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(n);
            a && a.PartId === e && 0 !== (s = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(
                n)) && 1 !== s && ((s = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData)
                .Part = e, s.ItemId = n, s.QualityId = a.QualityId, s.SortIndex = a.SortIndex, r.push(s))
        }
        return r
    }
    eYp(e) {
        var t;
        return 0 === e.ItemId ? 0 : 1 === (t = ModelManager_1.ModelManager.MotorcycleDiyModel
                .GetDecorationState(e.ItemId)) ? 1 : ModelManager_1.ModelManager.MotorcycleDiyModel
            .CheckRedDotInViewOpenCache(e.ItemId) ? 2 : 2 === t ? 3 : 3 === t ? 4 : 4 === t ? 5 : 6
    }
    kfo(e, t) {
        if (t) {
            ModelManager_1.ModelManager.MotorcycleDiyModel.CollectRedDotOnViewOpen(3, e);
            const i = this.NEg(e);
            i.sort(this.GEg), this.UEg.RefreshByData(i, !0, () => {
                this.Xyf(e, i)
            }), void(this.xEg = i)
        } else this.UEg.RefreshByData(this.xEg, !0)
    }
    Xyf(e, t) {
        let i = 0,
            r = 0;
        var o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationId(e),
            o = (r = 0 !== o ? o : ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationId(e), t
                .find(e => e.ItemId === r));
        o && (i = t.indexOf(o)), this.UEg.IsGridDisplaying(i) || this.UEg.ScrollToGridIndex(i, !1), this.UEg
            .DeselectCurrentGridProxy(), this.UEg.SelectGridProxy(i)
    }
}
exports.MotorcycleDiyDecorationTabView = MotorcycleDiyDecorationTabView;
//# sourceMappingURL=MotorcycleDiyDecorationTabView.js.map
