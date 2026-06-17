"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ComposePopupView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../../../Item/Data/ItemDefines"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ComposePopupGridItem_1 = require("./ComposePopupGridItem");
class ComposePopupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.JPt = void 0, this.hRa = void 0, this.ZAt = void 0, this.fgm = void 0, this
            .ggm = void 0, this.Cgm = !1, this.pgm = void 0, this.yY0 = void 0, this.vgm = void 0, this.s2m = !
            1, this.N8e = e => {
                this.Cgm = 1 === e, this.Og()
            }, this.ygm = () => {
                this.s2m || this.Og()
            }, this.jWt = () => {
                var e = new ComposePopupGridItem_1.ComposePopupGridItem;
                return e.BelongView = this.vgm, e
            }, this.p5t = () => {
                if (this.ggm) {
                    let e = 0;
                    for (const s of this.ggm)
                        if (s.Item.ItemId === ItemDefines_1.EItemId.Gold) {
                            var t = s.Item.Count - s.Item.SelectedCount;
                            if (t <= 0) break;
                            let i = 0;
                            s.ComposeList?.forEach(e => {
                                var t = ModelManager_1.ModelManager.ComposePopupModel.GetGiftInnerCount(
                                    e.ItemId, ItemDefines_1.EItemId.Gold);
                                i += t * e.Count
                            }), e = i - t;
                            break
                        } var i;
                    0 < e ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(390))
                            .ItemIdMap = new Map([
                                [ItemDefines_1.EItemId.Gold, e]
                            ]), i.FunctionMap.set(2, () => {
                                this.Sgm()
                            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) :
                        this.Sgm()
                }
            }, this.rki = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIExtendToggle],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.N8e]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        e.push(ControllerHolder_1.ControllerHolder.ComposeController.SendSynthesisInfoRequestAsync()), this
            .hRa = new ButtonItem_1.ButtonItem, e.push(this.hRa.CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner())), this.ZAt = new ButtonItem_1.ButtonItem, e.push(this.ZAt
                .CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.JPt = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this
            .jWt), this.hRa?.SetFunction(this.rki), this.ZAt?.SetFunction(this.p5t);
        var e, t = this.OpenParam;
        t && (e = ModelManager_1.ModelManager.ComposePopupModel.MergeDuplicateSelectedData(t.SelectedItemList),
            this.fgm = this.pLm(e), this.pgm = t.ClickConfirm, this.yY0 = t.BeforeCompose, this.vgm = t
            .BelongView, e = this.Mgm(this.fgm), this.Cgm = 0 !== e.Result, this.GetText(0)
            ?.ShowTextNew(0 === e.Result ? "AutoSynthesis_MaterialEnough_Title" :
                "AutoSynthesis_MaterialMissing_Title"), this.GetExtendToggle(5)
            .SetToggleStateForce(this.Cgm ? 1 : 0, !1))
    }
    OnBeforeShow() {
        this.Og()
    }
    OnAfterHide() {
        this.JPt?.GetScrollItemList()
            .forEach(e => {
                e.StopNiagara()
            })
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.ygm)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.ygm)
    }
    Og() {
        for (const t of this.fgm) t.SelectedCount = ModelManager_1.ModelManager.InventoryModel
            .GetItemCountByConfigId(t.ItemId);
        var e = ModelManager_1.ModelManager.ComposePopupModel.CheckComposeResult(this.fgm, this.Cgm);
        this.Esi(e.GridDataList), this.M3e(0 === e.Result), this.Egm()
    }
    Esi(e) {
        e = this.HHp(e);
        this.ggm = e, this.JPt?.RefreshByData(e)
    }
    M3e(e) {
        this.ZAt?.SetEnableClick(e), this.ZAt?.SetShowText(e ? "AutoSynthesis_LevelUpBtn_Text" :
            "AutoSynthesis_MaterialMissingBtn_Text")
    }
    Egm() {
        this.GetExtendToggle(5)
            ?.RootUIComp.SetUIActive(ModelManager_1.ModelManager.ComposePopupModel.IsComposeGiftShouldShow(this
                .fgm))
    }
    Sgm() {
        this.ZAt?.SetEnableClick(!1), this.yY0?.(), ControllerHolder_1.ControllerHolder.ComposeController
            .SendSynthesisItemRequestBatchNew(this.ggm, () => {
                this.s2m = !0, this.pgm?.()
            })
            .finally(() => {
                this.CloseMe()
            })
    }
    Mgm(e) {
        var t = ModelManager_1.ModelManager.ComposePopupModel.CheckComposeResult(e, !1);
        return 0 === t.Result ? {
                Result: 0,
                GridDataList: t.GridDataList
            } : 0 === (t = ModelManager_1.ModelManager.ComposePopupModel.CheckComposeResult(e, !0))
            .Result ? {
                Result: 1,
                GridDataList: t.GridDataList
            } : {
                Result: 2,
                GridDataList: t.GridDataList
            }
    }
    HHp(e) {
        var t = [],
            i = [];
        for (const s of e)(1 === s.State ? t : i)
            .push(s);
        return t.sort((e, t) => {
            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.Item.ItemId)
                ?.QualityId ?? 0;
            return (ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.Item.ItemId)
                ?.QualityId ?? 0) - e
        }), [...t, ...i]
    }
    pLm(e) {
        return e.sort((e, t) => {
            e = 0 <= e.SelectedCount - e.Count, t = 0 <= t.SelectedCount - t.Count;
            return e && !t ? 1 : !e && t ? -1 : 0
        })
    }
}
exports.ComposePopupView = ComposePopupView;
//# sourceMappingURL=ComposePopupView.js.map
