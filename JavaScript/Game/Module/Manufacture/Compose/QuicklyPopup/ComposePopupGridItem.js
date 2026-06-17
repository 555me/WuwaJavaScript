"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ComposePopupGridItem = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    ItemDefines_1 = require("../../../Item/Data/ItemDefines"),
    CostMediumItemGrid_1 = require("../../../RoleUi/RoleBreach/CostMediumItemGrid"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ITEM_INVALID_ID = -1;
class ComposePopupGridItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.sft = void 0, this.egm = void 0, this.tgm = void 0, this.igm = void 0, this
            .bdm = void 0, this.rgm = 0, this.BelongView = void 0, this.ogm = () => {
                var t = new ComposePopupScrollItemGrid;
                return t.OnToggleCallback = t => {
                    this.ngm(t)
                }, t
            }, this.p5t = () => {
                if (this.bdm) switch (this.bdm.State) {
                    case 0: {
                        const e = [];
                        this.bdm.ComposeList?.forEach(t => {
                            e.push({
                                L8n: t.ItemId,
                                UVn: t.Count
                            })
                        });
                        var t = this.bdm.Item.Count - this.bdm.Item.SelectedCount;
                        ControllerHolder_1.ControllerHolder.ComposeController.SendSynthesisItemRequestNew(
                            this.bdm.Item.ItemId, t, e, () => {
                                ControllerHolder_1.ControllerHolder.ScrollingTipsController
                                    .ShowTipsByTextId("AutoSynthesis_PurificationFinish_Tips")
                            }), this.fAm();
                        break
                    }
                    case 1: {
                        const i = new Map;
                        this.bdm.ComposeList?.forEach(t => {
                                i.set(t.ItemId, t.Count)
                            }), ControllerHolder_1.ControllerHolder.ComposeController
                            .SendBatchMaterialReplaceRequest(this.bdm.Item.ItemId, i, () => {
                                ControllerHolder_1.ControllerHolder.ScrollingTipsController
                                    .ShowTipsByTextId("AutoSynthesis_SynthesizeFinish_Tips")
                            }), this.fAm();
                        break
                    }
                    case 3:
                        0 === this.rgm ? ControllerHolder_1.ControllerHolder.ScrollingTipsController
                            .ShowTipsByTextId("SkipTask_Prevent") : SkipTaskManager_1.SkipTaskManager
                            .RunByConfigId(this.rgm, this.bdm.Item.ItemId)
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UINiagara]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.sft = new ComposePopupMediumItemGrid, t.push(this.sft.CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner())), this.tgm = new ButtonItem_1.ButtonItem, t.push(this.tgm
                .CreateThenShowByActorAsync(this.GetItem(10)
                    .GetOwner())), this.igm = new ButtonItem_1.ButtonItem, t.push(this.igm
                .CreateThenShowByActorAsync(this.GetItem(9)
                    .GetOwner())), await Promise.all(t), this.egm = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this.ogm)
    }
    OnStart() {
        this.sft?.BindOnCanExecuteChange(() => !1), this.sft.UseSelectedCoin = !1, this.tgm?.SetFunction(this
            .p5t), this.igm?.SetFunction(this.p5t)
    }
    Refresh(t, e, i) {
        if (this.bdm?.Item.ItemId !== t.Item.ItemId && this.StopNiagara(), this.bdm = t, this.$8d(t.State), this
            .sgm(t.Item), t.ComposeList) {
            let e = void 0;
            t.Item.ItemId === ItemDefines_1.EItemId.Gold ? ((e = [])
                    .push(t.Item), t.ComposeList.forEach(t => {
                        e?.push(t)
                    })) : e = t.ComposeList, 0 === t.State || 1 === t.State ? this.agm(e) : this.egm
                ?.RefreshByData(e)
        }
    }
    $8d(e) {
        var t = 2 === e,
            i = 2 !== e && 3 !== e,
            s = 3 === e,
            r = 0 === e || 1 === e || 3 === e,
            o = 0 === e;
        if (this.GetItem(0)
            ?.SetUIActive(t), this.GetItem(11)
            ?.SetUIActive(t), this.GetItem(6)
            ?.SetUIActive(i), this.GetItem(12)
            ?.SetUIActive(r), this.GetItem(13)
            ?.SetUIActive(3 === e && this.bdm.Item.ItemId !== ItemDefines_1.EItemId.Gold), this.tgm
            ?.SetUiActive(o), this.igm?.SetUiActive(r && !o), o) {
            let t = void 0;
            t = this.bdm.Item.ItemId === ItemDefines_1.EItemId.Gold ? "AutoSynthesis_GetCellCreditBtn_Text" :
                ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(this.bdm.Item.ItemId)
                ?.IsCollect ? "GatherCraft_Btn" : "PrefabTextItem_4115765186_Text", this.tgm?.SetShowText(t)
        } else if (r) {
            let t = void 0;
            t = 1 === e ? "AutoSynthesis_ConversionBtn_Text" : "AutoSynthesis_TrackBtn_Text", this.igm
                ?.SetShowText(t)
        }
        let n = i;
        t = this.GetText(5);
        if (t?.SetUIActive(s), 3 === e) {
            o = this.hgm(this.bdm.Item.ItemId);
            if (!o) return t?.ShowTextNew("AutoSynthesis_Track_Tips"), void(this.rgm = 0);
            this.bdm.Item.ItemId === ItemDefines_1.EItemId.Gold ? (t?.ShowTextNew(
                "AutoSynthesis_CellCreditMissing_Tips"), n = !0, this.egm?.RefreshByData([this.bdm
                .Item])) : t?.ShowTextNew(o.Description), this.rgm = o.Id
        }
        this.GetScrollViewWithScrollbar(2)
            ?.RootUIComp.SetUIActive(n)
    }
    hgm(t) {
        t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t)
            ?.ItemAccess;
        if (t && !(t.length <= 0)) {
            var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("ComposePopupSkipBlackList");
            for (const s of t)
                if (void 0 === e.find(t => t === s))
                    if (ModelManager_1.ModelManager.SkipInterfaceModel.CheckAccessPathCondition(s)) {
                        var i = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(s);
                        if (i && 1 !== i.Type) return i
                    }
        }
    }
    sgm(t) {
        this.sft?.Refresh(t, !1, 0), this.sft?.BindOnExtendToggleClicked(() => {
            this.ngm(t)
        })
    }
    agm(e) {
        var i = CommonParamById_1.configCommonParamById.GetIntConfig("CraftingMaterialGridNum"),
            s = [...e];
        for (let t = e.length; t < i; t++) s.push({
            ItemId: ITEM_INVALID_ID,
            IncId: 0,
            Count: 0,
            SelectedCount: 0
        });
        this.egm?.RefreshByData(s)
    }
    ngm(t) {
        ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(t.ItemId, !0), ModelManager_1
            .ModelManager.ComposeModel.ComposeSelectItem = t, ModelManager_1.ModelManager.ComposeModel
            .ComposeSkipSourceView = this.BelongView, ModelManager_1.ModelManager.InventoryModel
            .SetItemNeedCount(t.Count - t.SelectedCount)
    }
    fAm() {
        this.GetUiNiagara(14)
            ?.SetUIActive(!0)
    }
    StopNiagara() {
        this.GetUiNiagara(14)
            ?.SetUIActive(!1)
    }
}
exports.ComposePopupGridItem = ComposePopupGridItem;
class ComposePopupScrollItemGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.lgm = void 0, this.OnToggleCallback = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.lgm = new ComposePopupMediumItemGrid, await this.lgm.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    OnStart() {
        this.lgm?.BindOnCanExecuteChange(() => !1)
    }
    Refresh(t, e, i) {
        t.ItemId === ITEM_INVALID_ID ? (this.GetItem(1)
            ?.SetUIActive(!0), this.GetItem(0)
            ?.SetUIActive(!1)) : (this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(0)
            ?.SetUIActive(!0), this.lgm?.Refresh(t, e, i), this.lgm?.BindOnExtendToggleClicked(() => {
                this.OnToggleCallback?.(t)
            }))
    }
}
class ComposePopupMediumItemGrid extends CostMediumItemGrid_1.CostMediumItemGrid {
    constructor() {
        super(...arguments), this.UseSelectedCoin = !0
    }
    OnRefresh(t, e, i) {
        t.ItemId === ItemDefines_1.EItemId.Gold ? this._gm(t) : super.OnRefresh(t, e, i)
    }
    _gm(t) {
        var e = t.ItemId,
            i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
        i && (e = {
                Type: 4,
                Data: t,
                ItemConfigId: e,
                StarLevel: i.QualityId,
                IsOmitBottomText: !1
            }, i = t.SelectedCount >= t.Count, this.UseSelectedCoin ? (e.BottomTextId = i ?
                "AutoSynthesis_CellCreditEnough_Num" : "AutoSynthesis_CellCreditLack_Num", e
                .BottomTextParameter = [t.SelectedCount.toString()]) : i ? (e.BottomTextId =
                "AutoSynthesis_CellCreditEnough_Num", e.BottomTextParameter = [t.Count.toString()]) : e
            .BottomText = t.Count.toString(), this.Apply(e))
    }
}
//# sourceMappingURL=ComposePopupGridItem.js.map
