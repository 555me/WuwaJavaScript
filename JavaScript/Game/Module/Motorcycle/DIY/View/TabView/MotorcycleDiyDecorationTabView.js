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
        super(...arguments), this.OnTabCameraClick = void 0, this.Eyf = void 0, this.DEg = void 0, this.Tyf = [], this.UEg = [], this.ebl = void 0, this.xEg = 0, this.Uou = 0, this.BEg = (e, t) => {
            return new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItem
        }, this.pqe = e => {
            e = this.Tyf[e];
            this.xEg = e.PartId, this.kfo(e.PartId, !0), this.OnTabCameraClick?.(this.xEg)
        }, this.kEg = () => {
            var e = new MotorcycleDiyStickerDecoItem_1.MotorcycleDiyStickerDecoItem;
            return e.OnClickToggleBack = this.qEg, e
        }, this.OEg = (e, t) => {
            var i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(e.ItemId),
                o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(t.ItemId);
            return i !== o ? i - o : (i = e.QualityId) !== (o = t.QualityId) ? o - i : (o = e.SortIndex, t.SortIndex - o)
        }, this.GEg = () => {
            this.kfo(this.xEg, !1)
        }, this.qEg = (e, t, i) => {
            var o, r, s, a, n, h, l = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(e);
            4 === l ? (t.SetToggleState(0), (o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetBanTips(3, e)) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning01", o[0], o[1])) : (this.ebl && this.ebl.SetToggleState(0), this.ebl = t, this.ebl.SetToggleState(1), this.UiViewSequence.StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequencePurely("Switch"), 0 === e ? MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetEmptyDecoration(this.xEg) : MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.AddDecoration(e), o = ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultDecoration(this.xEg), t = 0 === e && !o, ModelManager_1.ModelManager.MotorcycleDiyModel.SetSelectDecorationInfo(this.xEg, e), 2 !== l && !t || (o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationIdList(!0), ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorDecorationRequest(o)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyOnSelectToggleClick, 3, this.xEg, e), ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewItem(e) && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateItemNewUnlocked(e, !1), i.SetUIActive(!1)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate), this.kfo(this.xEg, !1), t = this.GetItem(7), o = this.GetItem(10), i = this.GetItem(12), r = this.GetText(11), s = this.GetButton(9), a = this.GetText(13), h = this.GetText(6), n = this.GetText(8), t.SetUIActive(!1), o.SetUIActive(!1), i.SetUIActive(!1), s.RootUIComp.SetUIActive(!1), e <= 0 ? (t = CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyDecorationName"), n.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(h, t)) : (n.SetUIActive(!0), t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(n, t.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(h, t.Title), this.GetItem(7).SetUIActive(3 === l), (e = t.ItemAccess[0]) && (n = ConfigManager_1.ConfigManager.SkipInterfaceConfig.GetAccessPathConfig(e), this.Uou = e, h = n.SkipName, s.RootUIComp.SetUIActive(-1 !== h && 3 === l), i.SetUIActive(3 === l), o.SetUIActive(-1 === h && 3 === l), LguiUtil_1.LguiUtil.SetLocalTextNew(r, n.Description), LguiUtil_1.LguiUtil.SetLocalTextNew(a, n.Description))))
        }, this.rmf = () => {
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
            [9, this.rmf]
        ]
    }
    async OnBeforeStartAsync() {
        var e, t;
        this.xEg = this.ExtraParams ?? 0, this.Eyf = new TabComponent_1.TabComponent(this.GetHorizontalLayout(0).RootUIComp, this.BEg, this.pqe, void 0), this.DEg = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this.GetItem(4).GetOwner(), this.kEg, !0), MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.forEach((e, t) => {
            var i = new MotorcycleDiyPartTabItem_1.MotorcycleDiyPartTabItemData;
            i.OutlookType = 3, i.PartId = e, i.IsShowLine = t !== MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.length - 1, this.Tyf.push(i)
        }), await this.Eyf.RefreshTabItemAsync(this.Tyf);
        for ([e, t] of this.Eyf.GetTabItemMap()) t.BindRedDot("MotorcycleDiyDecorationPartTab", this.Tyf[e].PartId), t.BindPreviewRedDot("MotorcycleDiyDecorationPrePartTab", this.Tyf[e].PartId);
        this.GetButton(14).RootUIComp.SetUIActive(!1), this.GetItem(16).SetUIActive(!0), this.GetItem(15).SetUIActive(!1)
    }
    OnBeforeShow() {
        var e = 0 < this.xEg ? this.xEg - 1 : 0;
        this.Eyf.SelectToggleByIndex(e, !0)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.GEg)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.GEg)
    }
    RefreshItemScrollView() {
        void 0 !== this.DEg && this.kfo(this.xEg, !0)
    }
    FEg(e) {
        var t, i, o = [],
            r = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData,
            r = (r.Part = e, o.push(r), ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationId(e)),
            r = (r && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(r), (i = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData).Part = e, i.ItemId = r, i.QualityId = t ? t.QualityId : 0, i.SortIndex = t ? t.SortIndex : 0, o.push(i)), ModelManager_1.ModelManager.MotorcycleDiyModel.GetCanUseDecorationsIdsInRegion());
        for (const n of r) {
            var s, a = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(n);
            a && a.PartId === e && 0 !== (s = ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(n)) && 1 !== s && ((s = new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData).Part = e, s.ItemId = n, s.QualityId = a.QualityId, s.SortIndex = a.SortIndex, o.push(s))
        }
        return o
    }
    kfo(e, t) {
        if (t) {
            const i = this.FEg(e);
            i.sort(this.OEg), this.DEg.RefreshByData(i, !0, () => {
                this.xyf(e, i)
            }), void(this.UEg = i)
        } else this.DEg.RefreshByData(this.UEg, !0)
    }
    xyf(e, t) {
        let i = 0,
            o = 0;
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationId(e),
            r = (o = 0 !== r ? r : ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationId(e), t.find(e => e.ItemId === o));
        r && (i = t.indexOf(r)), this.DEg.IsGridDisplaying(i) || this.DEg.ScrollToGridIndex(i, !1), this.DEg.DeselectCurrentGridProxy(), this.DEg.SelectGridProxy(i)
    }
}
exports.MotorcycleDiyDecorationTabView = MotorcycleDiyDecorationTabView;
//# sourceMappingURL=MotorcycleDiyDecorationTabView.js.map