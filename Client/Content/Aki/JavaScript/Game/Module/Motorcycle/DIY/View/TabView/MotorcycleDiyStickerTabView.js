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
    TabComponent_1 = require("../../../../Common/TabComponent/TabComponent"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleDiyStickerItem_1 = require("../../Item/MotorcycleDiyStickerItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine"),
    MotorcycleDiyStickerTabItem_1 = require("../../TabItem/MotorcycleDiyStickerTabItem"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    StringBuilder_1 = require("../../../../../../Core/Utils/StringBuilder"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
class MotorcycleDiyStickerTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.FCf = void 0, this.NCf = void 0, this.VCf = [], this.tOf = [], this.ebl = void 0, this.HCf = 0, this.Uou = 0, this.$Cf = (e, i) => {
            return new MotorcycleDiyStickerTabItem_1.MotorcycleDiyStickerTabItem
        }, this.pqe = e => {
            e = this.VCf[e];
            this.HCf = e.StickerPart, this.kfo(e.StickerPart, !0)
        }, this.WCf = () => {
            var e = new MotorcycleDiyStickerItem_1.MotorcycleDiyStickerItem;
            return e.OnClickToggleBack = this.QCf, e
        }, this.KCf = (e, i) => {
            var t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e.StickerId),
                r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(i.StickerId);
            return t !== r ? t - r : (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e.StickerId), r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(i.StickerId), (e = t ? t.QualityId : 0) !== (i = r ? r.QualityId : 0) ? i - e : (i = t ? t.SortIndex : 0, (r ? r.SortIndex : 0) - i))
        }, this.XCf = () => {
            this.kfo(this.HCf, !1)
        }, this.QCf = (e, i, t) => {
            var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e);
            if (4 === r) {
                i.SetToggleState(0);
                var o, n, a = new StringBuilder_1.StringBuilder,
                    s = new StringBuilder_1.StringBuilder,
                    l = [1, 2, 3],
                    _ = [],
                    h = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e),
                    M = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorComponentGroupConfig(h.GroupId),
                    h = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(h.Title);
                a.Append('"'), a.Append(h ?? ""), a.Append('"'), _.push(M.Id);
                for (const u of l) u !== this.HCf && (0 !== (n = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerId(u) ?? 0) && (o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(n), n = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorComponentGroupConfig(o.GroupId)) && !_.includes(n.Id)) && (n = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o.Title), s.Append('"'), s.Append(n ?? ""), s.Append('"'));
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning01", a.ToString(), s.ToString())
            } else {
                this.ebl && this.ebl.SetToggleState(0), this.ebl = i, this.ebl.SetToggleState(1), this.UiViewSequence.StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequencePurely("Switch"), 0 === e ? MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetEmptySticker(this.HCf) : MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ChangeMaterialByStickerId(e);
                var c, h = ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSticker(this.HCf),
                    M = 0 === e && !h,
                    a = (ModelManager_1.ModelManager.MotorcycleDiyModel.SetSelectStickerInfo(this.HCf, e), 2 !== r && !M || (l = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(!0), ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorStickerRequest(l)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyOnSelectToggleClick, this.HCf, e), ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewItem(e)),
                    i = (a && (ModelManager_1.ModelManager.MotorcycleDiyModel.UpdateItemNewUnlocked(e, !1), t.SetUIActive(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate)), this.GetItem(7)),
                    h = this.GetItem(10),
                    M = this.GetItem(12),
                    l = this.GetText(11),
                    a = this.GetButton(9),
                    t = this.GetText(13),
                    g = this.GetText(6),
                    y = this.GetText(8);
                i.SetUIActive(!1), h.SetUIActive(!1), M.SetUIActive(!1), a.RootUIComp.SetUIActive(!1), e <= 0 ? (i = CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyStickerName"), c = CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyStickerType"), y.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(y, c), LguiUtil_1.LguiUtil.SetLocalTextNew(g, i)) : (c = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(y, c.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(g, c.Title), this.GetItem(7).SetUIActive(3 === r), (i = c.ItemAccess[0]) && (e = ConfigManager_1.ConfigManager.SkipInterfaceConfig.GetAccessPathConfig(i), this.Uou = i, y = e.SkipName, a.RootUIComp.SetUIActive(-1 !== y && 3 === r), M.SetUIActive(3 === r), h.SetUIActive(-1 === y && 3 === r), LguiUtil_1.LguiUtil.SetLocalTextNew(l, e.Description), LguiUtil_1.LguiUtil.SetLocalTextNew(t, e.Description)))
            }
        }, this.scf = () => {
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
            [13, UE.UIText]
        ], this.BtnBindInfo = [
            [9, this.scf]
        ]
    }
    async OnBeforeStartAsync() {
        this.FCf = new TabComponent_1.TabComponent(this.GetHorizontalLayout(0).RootUIComp, this.$Cf, this.pqe, void 0), this.NCf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2), this.GetItem(4).GetOwner(), this.WCf, !0);
        [1, 2, 3].forEach((e, i) => {
            var t = new MotorcycleDiyStickerTabItem_1.MotorcycleDiyStickerTabItemData;
            t.StickerPart = e, this.VCf.push(t)
        }), await this.FCf.RefreshTabItemAsync(this.VCf);
        var e, i, t = this.FCf.GetTabItemMap();
        for ([e, i] of t) i.BindRedDot("MotorcycleDiyStickerPartTab", this.VCf[e].StickerPart)
    }
    OnBeforeShow() {
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetJumpStickerIndex();
        this.FCf.SelectToggleByIndex(e, !0)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.XCf)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.XCf)
    }
    RefreshPartScrollView() {
        this.kfo(this.HCf, !0)
    }
    YCf(e) {
        var i = ModelManager_1.ModelManager.MotorcycleDiyModel,
            t = [],
            r = (t.push(new MotorcycleDiyDefine_1.MotorcycleDiyStickerItemData(e, 0)), i.GetEquippedStickerId(e));
        r && t.push(new MotorcycleDiyDefine_1.MotorcycleDiyStickerItemData(e, r));
        for (const n of i.CurCanUseStickerIds) {
            var o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(n);
            o && o.PartId === e && 0 !== (o = i.GetStickerState(n)) && 1 !== o && t.push(new MotorcycleDiyDefine_1.MotorcycleDiyStickerItemData(e, n))
        }
        return t
    }
    kfo(e, i) {
        if (i) {
            const t = this.YCf(e);
            t.sort(this.KCf), this.NCf.RefreshByData(t, !0, () => {
                this.zCf(e, t)
            }), void(this.tOf = t)
        } else this.NCf.RefreshByData(this.tOf, !0)
    }
    zCf(e, i) {
        let t = 0,
            r = 0;
        var o = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerId(e),
            o = (r = void 0 !== o ? o : ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerId(e), i.find(e => e.StickerId === r));
        o && (t = i.indexOf(o)), this.NCf.IsGridDisplaying(t) || this.NCf.ScrollToGridIndex(t, !1), this.NCf.DeselectCurrentGridProxy(), this.NCf.SelectGridProxy(t)
    }
}
exports.MotorcycleDiyStickerTabView = MotorcycleDiyStickerTabView;
//# sourceMappingURL=MotorcycleDiyStickerTabView.js.map