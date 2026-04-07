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
        super(...arguments), this.OnTabCameraClick = void 0, this.Oyf = void 0, this.UEg = void 0, this.Fyf = [], this.xEg = [], this.ebl = void 0, this.BEg = 0, this.Uou = 0, this.kEg = (e, t) => {
            return new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItem
        }, this.pqe = e => {
            e = this.Fyf[e];
            this.BEg = e.PartId, this.kfo(e.PartId, !0), this.OnTabCameraClick?.(this.BEg)
        }, this.qEg = () => {
            var e = new MotorcycleDiyStickerDecoItem_1.MotorcycleDiyStickerDecoItem;
            return e.OnClickToggleBack = this.OEg, e
        }, this.GEg = (e, t) => {
            var i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(e.ItemId),
                o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(t.ItemId);
            return i !== o ? i - o : (i = ModelManager_1.ModelManager.MotorcycleDiyModel.CheckRedDotInViewOpenCache(e.ItemId) ? 1 : 0) != (o = ModelManager_1.ModelManager.MotorcycleDiyModel.CheckRedDotInViewOpenCache(t.ItemId) ? 1 : 0) ? o - i : (o = e.QualityId) !== (i = t.QualityId) ? i - o : (i = e.SortIndex, t.SortIndex - i)
        }, this.FEg = () => {
            ModelManager_1.ModelManager.MotorcycleDiyModel.CollectRedDotOnViewOpen(3), this.kfo(this.BEg, !1)
        }, this.OEg = (e, t, i) => {
            var o, r, a, s, n, h, l, M = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(e);
            4 === M ? (t.SetToggleState(0), (o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetBanTips(3, e)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning01", o[0], o[1])) : (this.ebl && this.ebl.SetToggleState(0), this.ebl = t, this.ebl.SetToggleState(1), this.UiViewSequence.StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequencePurely("Switch"), 0 === e ? MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetEmptyDecoration(this.BEg) : MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.AddDecoration(e), o = ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultDecoration(this.BEg), t = 0 === e && !o, ModelManager_1.ModelManager.MotorcycleDiyModel.SetSelectDecorationInfo(this.BEg, e), 2 !== M && !t || (o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationIdList(!0), ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorDecorationRequest(o)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyOnSelectToggleClick, 3, this.BEg, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate), this.kfo(this.BEg, !1), t = this.GetItem(7), o = this.GetItem(10), r = this.GetItem(12), a = this.GetText(11), s = this.GetButton(9), n = this.GetText(13), l = this.GetText(6), h = this.GetText(8), t.SetUIActive(!1), o.SetUIActive(!1), r.SetUIActive(!1), s.RootUIComp.SetUIActive(!1), e <= 0 ? (t = CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyDecorationName"), h.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(l, t)) : (h.SetUIActive(!0), t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(h, t.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(l, t.Title), this.GetItem(7).SetUIActive(3 === M), (e = t.ItemAccess[0]) && (h = ConfigManager_1.ConfigManager.SkipInterfaceConfig.GetAccessPathConfig(e), this.Uou = e, l = h.SkipName, s.RootUIComp.SetUIActive(-1 !== l && 3 === M), r.SetUIActive(3 === M), o.SetUIActive(-1 === l && 3 === M), LguiUtil_1.LguiUtil.SetLocalTextNew(a, h.Description), LguiUtil_1.LguiUtil.SetLocalTextNew(n, h.Description))))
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
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.pmf]
        ]
    }
    async OnBeforeStartAsync() {
        var e, t;
        this.BEg = this.ExtraParams ?? 0, this.Oyf = new TabComponent_1.TabComponent(this.GetHorizontalLayout(0).RootUIComp, this.kEg, this.pqe, void 0), this.UEg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this.GetItem(4).GetOwner(), this.qEg, !0), MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.forEach((e, t) => {
            var i = new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItemData;
            i.OutlookType = 3, i.PartId = e, i.IsShowLine = t !== MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.length - 1, this.Fyf.push(i)
        }), await this.Oyf.RefreshTabItemAsync(this.Fyf);
        for ([e, t] of this.Oyf.GetTabItemMap()) t.BindRedDot("MotorcycleDiyDecorationPartTab", this.Fyf[e].PartId), t.BindPreviewRedDot("MotorcycleDiyDecorationPrePartTab", this.Fyf[e].PartId);
        this.GetButton(14).RootUIComp.SetUIActive(!1), this.GetItem(16).SetUIActive(!1), this.GetItem(15).SetUIActive(!0)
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
        var t, i, o = [],
            r = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData,
            r = (r.Part = e, o.push(r), ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationId(e)),
            r = (r && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(r), (i = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData).Part = e, i.ItemId = r, i.QualityId = t ? t.QualityId : 0, i.SortIndex = t ? t.SortIndex : 0, o.push(i)), ModelManager_1.ModelManager.MotorcycleDiyModel.GetCanUseDecorationsIdsInRegion());
        for (const n of r) {
            var a, s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(n);
            s && s.PartId === e && 0 !== (a = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(n)) && 1 !== a && ((a = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData).Part = e, a.ItemId = n, a.QualityId = s.QualityId, a.SortIndex = s.SortIndex, o.push(a))
        }
        return o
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
            o = 0;
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationId(e),
            r = (o = 0 !== r ? r : ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationId(e), t.find(e => e.ItemId === o));
        r && (i = t.indexOf(r)), this.UEg.IsGridDisplaying(i) || this.UEg.ScrollToGridIndex(i, !1), this.UEg.DeselectCurrentGridProxy(), this.UEg.SelectGridProxy(i)
    }
}
exports.MotorcycleDiyDecorationTabView = MotorcycleDiyDecorationTabView;
//# sourceMappingURL=MotorcycleDiyDecorationTabView.js.map