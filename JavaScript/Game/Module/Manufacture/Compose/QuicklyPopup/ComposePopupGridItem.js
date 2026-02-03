"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ComposePopupGridItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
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
        super(...arguments), this.sft = void 0, this.egm = void 0, this.tgm = void 0, this.igm = void 0, this.bdm = void 0, this.rgm = 0, this.BelongView = void 0, this.ogm = () => {
            var e = new ComposePopupScrollItemGrid;
            return e.OnToggleCallback = e => {
                this.ngm(e)
            }, e
        }, this.p5t = () => {
            if (this.bdm) switch (this.bdm.State) {
                case 0: {
                    const t = [];
                    this.bdm.ComposeList?.forEach(e => {
                        t.push({
                            L8n: e.ItemId,
                            UVn: e.Count
                        })
                    });
                    var e = this.bdm.Item.Count - this.bdm.Item.SelectedCount;
                    ControllerHolder_1.ControllerHolder.ComposeController.SendSynthesisItemRequestNew(this.bdm.Item.ItemId, e, t, () => {
                        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("AutoSynthesis_PurificationFinish_Tips")
                    }), this.fAm();
                    break
                }
                case 1:
                    e = this.bdm.ComposeList?.[0];
                    if (!e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Compose", 90, "置换材料列表为空，请检查数据！"));
                    ControllerHolder_1.ControllerHolder.ComposeController.SendExchangeRequest(this.bdm.Item.ItemId, e.ItemId, e.Count, () => {
                        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("AutoSynthesis_SynthesizeFinish_Tips")
                    }), this.fAm();
                    break;
                case 3:
                    0 === this.rgm ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("SkipTask_Prevent") : SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.rgm, this.bdm.Item.ItemId)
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
        var e = [];
        this.sft = new ComposePopupMediumItemGrid, e.push(this.sft.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())), this.tgm = new ButtonItem_1.ButtonItem, e.push(this.tgm.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())), this.igm = new ButtonItem_1.ButtonItem, e.push(this.igm.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())), await Promise.all(e), this.egm = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this.ogm)
    }
    OnStart() {
        this.sft?.BindOnCanExecuteChange(() => !1), this.sft.UseSelectedCoin = !1, this.tgm?.SetFunction(this.p5t), this.igm?.SetFunction(this.p5t)
    }
    Refresh(e, t, i) {
        if (this.bdm?.Item.ItemId !== e.Item.ItemId && this.StopNiagara(), this.bdm = e, this.$8d(e.State), this.sgm(e.Item), e.ComposeList) {
            let t = void 0;
            e.Item.ItemId === ItemDefines_1.EItemId.Gold ? ((t = []).push(e.Item), e.ComposeList.forEach(e => {
                t?.push(e)
            })) : t = e.ComposeList, 0 === e.State ? this.agm(t) : this.egm?.RefreshByData(t)
        }
    }
    $8d(t) {
        var e = 2 === t,
            i = 2 !== t && 3 !== t,
            s = 3 === t || 1 === t,
            r = 0 === t || 1 === t || 3 === t,
            o = 0 === t;
        if (this.GetItem(0)?.SetUIActive(e), this.GetItem(11)?.SetUIActive(e), this.GetItem(6)?.SetUIActive(i), this.GetItem(12)?.SetUIActive(r), this.GetItem(13)?.SetUIActive(3 === t && this.bdm.Item.ItemId !== ItemDefines_1.EItemId.Gold), this.tgm?.SetUiActive(o), this.igm?.SetUiActive(r && !o), o) {
            let e = void 0;
            e = this.bdm.Item.ItemId === ItemDefines_1.EItemId.Gold ? "AutoSynthesis_GetCellCreditBtn_Text" : "PrefabTextItem_4115765186_Text", this.tgm?.SetShowText(e)
        } else if (r) {
            let e = void 0;
            e = 1 === t ? "AutoSynthesis_ConversionBtn_Text" : "AutoSynthesis_TrackBtn_Text", this.igm?.SetShowText(e)
        }
        let n = i;
        e = this.GetText(5);
        if (e?.SetUIActive(s), 1 === t) e?.ShowTextNew("AutoSynthesis_Conversion_Tips");
        else if (3 === t) {
            o = this.hgm(this.bdm.Item.ItemId);
            if (!o) return e?.ShowTextNew("AutoSynthesis_Track_Tips"), void(this.rgm = 0);
            this.bdm.Item.ItemId === ItemDefines_1.EItemId.Gold ? (e?.ShowTextNew("AutoSynthesis_CellCreditMissing_Tips"), n = !0, this.egm?.RefreshByData([this.bdm.Item])) : e?.ShowTextNew(o.Description), this.rgm = o.Id
        }
        this.GetScrollViewWithScrollbar(2)?.RootUIComp.SetUIActive(n)
    }
    hgm(e) {
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e)?.ItemAccess;
        if (e && !(e.length <= 0)) {
            var t = CommonParamById_1.configCommonParamById.GetIntArrayConfig("ComposePopupSkipBlackList");
            for (const s of e)
                if (void 0 === t.find(e => e === s))
                    if (ModelManager_1.ModelManager.SkipInterfaceModel.CheckAccessPathCondition(s)) {
                        var i = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(s);
                        if (i && 1 !== i.Type) return i
                    }
        }
    }
    sgm(e) {
        this.sft?.Refresh(e, !1, 0), this.sft?.BindOnExtendToggleClicked(() => {
            this.ngm(e)
        })
    }
    agm(t) {
        var i = CommonParamById_1.configCommonParamById.GetIntConfig("CraftingMaterialTypeMax"),
            s = [...t];
        for (let e = t.length; e < i; e++) s.push({
            ItemId: ITEM_INVALID_ID,
            IncId: 0,
            Count: 0,
            SelectedCount: 0
        });
        this.egm?.RefreshByData(s)
    }
    ngm(e) {
        ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e.ItemId, !0), ModelManager_1.ModelManager.ComposeModel.ComposeSelectItem = e, ModelManager_1.ModelManager.ComposeModel.ComposeSkipSourceView = this.BelongView, ModelManager_1.ModelManager.InventoryModel.SetItemNeedCount(e.Count - e.SelectedCount)
    }
    fAm() {
        this.GetUiNiagara(14)?.SetUIActive(!0)
    }
    StopNiagara() {
        this.GetUiNiagara(14)?.SetUIActive(!1)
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
        this.lgm = new ComposePopupMediumItemGrid, await this.lgm.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    OnStart() {
        this.lgm?.BindOnCanExecuteChange(() => !1)
    }
    Refresh(e, t, i) {
        e.ItemId === ITEM_INVALID_ID ? (this.GetItem(1)?.SetUIActive(!0), this.GetItem(0)?.SetUIActive(!1)) : (this.GetItem(1)?.SetUIActive(!1), this.GetItem(0)?.SetUIActive(!0), this.lgm?.Refresh(e, t, i), this.lgm?.BindOnExtendToggleClicked(() => {
            this.OnToggleCallback?.(e)
        }))
    }
}
class ComposePopupMediumItemGrid extends CostMediumItemGrid_1.CostMediumItemGrid {
    constructor() {
        super(...arguments), this.UseSelectedCoin = !0
    }
    OnRefresh(e, t, i) {
        e.ItemId === ItemDefines_1.EItemId.Gold ? this._gm(e) : super.OnRefresh(e, t, i)
    }
    _gm(e) {
        var t = e.ItemId,
            i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t);
        i && (t = {
            Type: 4,
            Data: e,
            ItemConfigId: t,
            StarLevel: i.QualityId,
            IsOmitBottomText: !1
        }, i = e.SelectedCount >= e.Count, this.UseSelectedCoin ? (t.BottomTextId = i ? "AutoSynthesis_CellCreditEnough_Num" : "AutoSynthesis_CellCreditLack_Num", t.BottomTextParameter = [e.SelectedCount.toString()]) : i ? (t.BottomTextId = "AutoSynthesis_CellCreditEnough_Num", t.BottomTextParameter = [e.Count.toString()]) : t.BottomText = e.Count.toString(), this.Apply(t))
    }
}
//# sourceMappingURL=ComposePopupGridItem.js.map