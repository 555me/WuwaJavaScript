"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponLevelUpView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiInteractLogReport_1 = require("../../../Ui/LogReport/UiInteractLogReport"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    AttributeItem_1 = require("../../Common/AttributeItem"),
    CommonItemSelectView_1 = require("../../Common/CommonItemSelectView"),
    CommonMultipleConsumeComponent_1 = require("../../Common/Consume/CommonMultipleConsumeComponent"),
    ItemGridConsumeComponent_1 = require("../../Common/Consume/ItemGridConsumeComponent"),
    ExpComponent_1 = require("../../Common/ExpTween/ExpComponent"),
    CommonIntensifyPropExpData_1 = require("../../Common/Model/CommonIntensifyPropExpData"),
    SelectableComponent_1 = require("../../Common/PropItem/SelectablePropItem/SelectableComponent"),
    SelectableExpData_1 = require("../../Common/PropItem/SelectablePropItem/SelectableExpData"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    ItemHintDefines_1 = require("../../ItemHint/Data/ItemHintDefines"),
    ItemHintViewNew_1 = require("../../ItemHint/Views/ItemHintViewNew"),
    RoleLevelUpSuccessController_1 = require("../../RoleUi/RoleLevel/RoleLevelUpSuccessController"),
    AttrListScrollData_1 = require("../../RoleUi/View/ViewData/AttrListScrollData"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../UiModel/UiModelUtil"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    WeaponController_1 = require("../WeaponController");
class WeaponLevelUpView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.dji = void 0, this.vji = new SelectableExpData_1.SelectableExpData, this
            .WeaponInstance = void 0, this.UOo = void 0, this.Cji = void 0, this.zuo = [], this.POo = void 0,
            this.pji = void 0, this.Mji = void 0, this.nvt = void 0, this.N2i = void 0, this.O2i = void 0, this
            .Boo = () => {
                this.FOo()
            }, this.xOo = () => {
                this.aco(), this.dji.PlayExpTween(this.vji), this.POo.length = 0, this.Iji(), this.Cji
                    .UpdateComponent(ItemDefines_1.EItemId.Gold, 0, this.pji), this.Cji.SetMaxState(this
                        .WeaponInstance.IsLevelMax())
            }, this.wOo = e => {
                this.zuo = e.sort((e, t) => {
                    e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e[0].ItemId);
                    return ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t[0].ItemId)
                        .QualityId - e.QualityId
                })
            }, this.BOo = e => this.WeaponInstance.GetLevelExp(e), this.xji = e => {
                return ModelManager_1.ModelManager.WeaponModel.GetWeaponItemExp(e.IncId, e.ItemId)
            }, this.tco = () => {
                this.bOo(), this.k1o()
            }, this.mvt = () => new AttributeItem_1.AttributeItem, this.Dji = () => {
                if (!this.POo || this.POo.length <= 0) ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsById("WeaponSelectMaterialTipsText");
                else if (this.Cji.GetEnoughMoney()) {
                    var t = () => {
                        var e = this.WeaponInstance.GetIncId();
                        WeaponController_1.WeaponController.SendPbWeaponLevelUpRequest(e, this.POo)
                    };
                    if (ModelManager_1.ModelManager.WeaponModel.LevelUpConfirmTipsNotShow) t();
                    else {
                        var i = this.__d(),
                            r = this.u_d(),
                            n = 0 < r.size,
                            s = 0 < i.length;
                        let e = void 0;
                        n && s ? e = this.n_d(i, r) : n ? e = this.s_d(r) : s && (e = this.a_d(i)), void 0 !==
                            e ? (e.FunctionMap.set(2, t), e.HasToggle = !0, e.ToggleText = MultiTextLang_1
                                .configMultiTextLang.GetLocalTextNew("Text_WeaponLevelUpTips_Text"), e
                                .SetToggleFunction(e => {
                                    ModelManager_1.ModelManager.WeaponModel.LevelUpConfirmTipsNotShow = e
                                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(
                                    e)) : t()
                    }
                } else ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("WeaponNoEnoughMoneyText")
            }, this.bji = (e, t) => {
                var i = new CommonItemSelectView_1.CommonItemSelectViewOpenViewData,
                    r = ModelManager_1.ModelManager.WeaponModel.GetWeaponExpItemList(this.WeaponInstance
                        .GetIncId()),
                    n = new CommonIntensifyPropExpData_1.CommonIntensifyPropExpData,
                    s = (n.CurrentExp = this.vji.GetCurrentExp(), n.CurrentLevel = this.vji.GetCurrentLevel(), n
                        .CurrentMaxLevel = this.vji.GetCurrentMaxLevel(), n.MaxExpFunction = this.BOo, n
                        .GetItemExpFunction = this.xji, this.POo),
                    o = new SelectableComponent_1.SelectableComponentData;
                o.IsSingleSelected = !1, o.OnChangeSelectedFunction = this.AMt, o.MaxSelectedGridNum = this.Cji
                    .GetMaxCount(), i.ItemDataBaseList = r, i.SelectedDataList = s ?? [], i.ExpData = n, i
                    .SelectableComponentData = o, i.UseWayId = 2, UiManager_1.UiManager.OpenView(
                        "CommonItemSelectViewRight", i)
            }, this.AMt = (e, t) => {
                this.POo = e, this.vji = t, this.Aji()
            }, this.Bji = () => {
                this.bji(0, 0)
            }, this.Uji = () => {
                this.POo = [], this.Aji()
            }, this.Pji = () => {
                var e, t, i = ModelManager_1.ModelManager.WeaponModel.GetWeaponExpItemListUseToAuto(this
                        .WeaponInstance.GetIncId()),
                    r = [],
                    n = this.GOo(this.Mji);
                for (const s of i) s.GetQuality() > n || (e = {
                    IncId: s.GetUniqueId(),
                    ItemId: s.GetConfigId(),
                    Count: s.GetCount(),
                    SelectedCount: 0
                }, r.push(e));
                0 === r.length ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                    "RoleNoMaterial") : (i = this.vji.GetExpDistanceToMax(), t = this.Cji.GetMaxCount(), i =
                    ModelManager_1.ModelManager.WeaponModel.AutoAddExpItem(i, t, r, this.xji), this.POo = i,
                    this.POo.sort((e, t) => {
                        e = 0 < e.IncId;
                        return e != 0 < t.IncId ? e ? 1 : -1 : 0
                    }), this.Aji())
            }, this.wji = (t, i) => {
                for (let e = this.POo.length - 1; 0 <= e; e--) this.POo[e].ItemId === i && this.POo[e].IncId ===
                    t && (this.POo[e].SelectedCount--, 0 === this.POo[e].SelectedCount) && this.POo.splice(e,
                    1);
                this.Aji()
            }, this.oLt = e => {
                this.Mji = e, this.NOo()
            }, this.nco = () => {
                UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(8), this.o_d(), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.WeaponCanGoBreach)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = new CommonMultipleConsumeComponent_1.CommonMultipleConsumeFunction;
        e.StrengthFunction = this.Dji, e.MaterialItemFunction = this.bji, e.ItemClickFunction = this.Bji, e
            .ReduceItemFunction = this.wji, e.AutoFunction = this.Pji, e.DeleteSelectFunction = this.Uji, this
            .Cji = new ItemGridConsumeComponent_1.ItemGridConsumeComponent(this.GetItem(2), e), await this.Cji
            .Init(), this.Cji.SetActive(!0)
    }
    OnStart() {
        var e = this.ExtraParams;
        this.WeaponInstance = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(e), this.OOo(), this
            .Uho(), this.kOo()
    }
    OnBeforeDestroy() {
        this.dji.Destroy(), this.Cji.Destroy(), this.o_d()
    }
    OnBeforeShow() {
        this.p_0(), this.bOo(), this.P5e(), this.k1o(), this.FOo()
    }
    p_0() {
        if (this.POo && 0 !== this.POo.length) {
            var i = ModelManager_1.ModelManager.WeaponModel,
                r = ModelManager_1.ModelManager.InventoryModel;
            for (let e = this.POo.length - 1; 0 <= e; e--) {
                var n = this.POo[e];
                let t = !0;
                if (0 < n.IncId) t = void 0 !== i.GetWeaponDataByIncId(n.IncId);
                else {
                    var s = r.GetItemDataBaseByConfigId(n.ItemId);
                    if (0 < s.length) {
                        let e = 0;
                        for (const o of s) e += o.GetCount();
                        n.SelectedCount > e && (n.SelectedCount = e), t = 0 < n.SelectedCount
                    } else t = !1
                }
                t || this.POo.splice(e, 1)
            }
        }
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponLevelUp, this.xOo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.WeaponLevelUpReceiveItem, this.wOo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnPlayerCurrencyChange, this.Boo)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponLevelUp, this.xOo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.WeaponLevelUpReceiveItem, this.wOo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnPlayerCurrencyChange, this.Boo)
    }
    OnHideUiTabViewBase(e) {
        e && UiManager_1.UiManager.CloseView("CommonItemSelectViewRight")
    }
    OOo() {
        this.dji = new ExpComponent_1.ExpComponent(this.GetItem(0), !1), this.dji.Init(), this.dji
            .SetLevelFormatText("LevelNumber"), this.dji.BindPlayCompleteCallBack(this.tco), this.vji
            .SetMaxExpFunction(this.BOo)
    }
    bOo() {
        this.VOo(), this.dji.UpdateInitState(this.vji)
    }
    VOo() {
        var e = this.WeaponInstance.GetLevel(),
            t = this.WeaponInstance.GetCurrentMaxLevel(),
            i = this.WeaponInstance.GetExp(),
            r = this.WeaponInstance.GetMaxLevel();
        this.vji.UpdateComponent(e, t, i, r)
    }
    aco() {
        var t = this.vji.GetCurrentLevel(),
            i = this.WeaponInstance.GetLevel(),
            r = (this.N2i = UiSceneManager_1.UiSceneManager.GetWeaponObserver(), this.O2i = UiSceneManager_1
                .UiSceneManager.GetWeaponScabbardObserver(), WeaponController_1.WeaponController
                .PlayWeaponRenderingMaterial("WeaponLevelUpMaterialController", this.N2i, this.O2i), this.N2i
                .Model);
        if (UiModelUtil_1.UiModelUtil.PlayEffectAtRootComponent(r, "WeaponLevelUpEffect"), t !== i) {
            r = this._co(t, i);
            let e = void 0;
            (e = this.WeaponInstance.CanGoBreach() ? {
                Title: "Text_WeaponLevelUpSuccessText_Text",
                LevelInfo: {
                    PreUpgradeLv: t,
                    UpgradeLv: i,
                    FormatStringId: "Text_LevelShow_Text",
                    IsMaxLevel: !0
                },
                AttributeInfo: r,
                ClickText: "Text_TurnToBreach_Text",
                ClickFunction: this.nco
            } : {
                Title: "Text_WeaponLevelUpSuccessText_Text",
                LevelInfo: {
                    PreUpgradeLv: t,
                    UpgradeLv: i,
                    FormatStringId: "Text_LevelShow_Text",
                    IsMaxLevel: this.WeaponInstance.GetLevel() === this.WeaponInstance.GetMaxLevel()
                },
                AttributeInfo: r
            }) && (t = ConfigManager_1.ConfigManager.RoleConfig.GetWeaponLevelUpSuccessDelayTime(), UiLayer_1
                .UiLayer.SetShowMaskLayer("OpenLevelUpSuccessView", !0), TimerSystem_1.GameplayTimerSystem
                .Delay(() => {
                    RoleLevelUpSuccessController_1.RoleLevelUpSuccessController.OpenSuccessAttributeView(e),
                        UiLayer_1.UiLayer.SetShowMaskLayer("OpenLevelUpSuccessView", !1), this.c_d()
                }, t))
        }
    }
    Uho() {
        this.nvt = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.mvt)
    }
    k1o() {
        var e = this.WeaponInstance.GetWeaponConfig(),
            t = (this.UOo = ModelManager_1.ModelManager.WeaponModel.GetWeaponAttributeParamList(e), this
                .WeaponInstance.GetBreachLevel()),
            i = this.vji.GetCurrentLevel(),
            r = this.vji.GetArrivedLevel(),
            n = [];
        for (const h of this.UOo) {
            var s = h.CurveId,
                o = h.PropId.Value,
                a = ModelManager_1.ModelManager.WeaponModel.GetCurveValue(s, o, i, t);
            let e = 0;
            i < r && (e = ModelManager_1.ModelManager.WeaponModel.GetCurveValue(s, o, r, t));
            s = {
                Id: h.PropId.Id,
                IsRatio: h.PropId.IsRatio,
                CurValue: a,
                BgActive: !0,
                ShowNext: e > a,
                NextValue: e
            };
            n.push(s)
        }
        this.nvt.RefreshByData(n)
    }
    _co(e, t) {
        var i = [],
            r = this.WeaponInstance.GetBreachLevel();
        for (const o of this.UOo) {
            var n = ModelManager_1.ModelManager.WeaponModel.GetCurveValue(o.CurveId, o.PropId.Value, e, r),
                s = ModelManager_1.ModelManager.WeaponModel.GetCurveValue(o.CurveId, o.PropId.Value, t, r);
            n !== s && (n = new AttrListScrollData_1.AttrListScrollData(o.PropId.Id, n, s, 0, o.PropId.IsRatio,
                0), i.push(RoleLevelUpSuccessController_1.RoleLevelUpSuccessController
                .ConvertsAttrListScrollDataToAttributeInfo(n)))
        }
        return i
    }
    kOo() {
        this.Cji.InitFilter(2, this.oLt), this.Cji.SetConsumeTexture(ItemDefines_1.EItemId.Gold), this.Mji =
            this.Cji.GetCurrentDropDownSelectIndex(), this.Mji && this.NOo();
        var t = this.Cji.GetMaxCount();
        this.pji = new Array(t);
        for (let e = 0; e < t; e++) this.pji[e] = [{
            IncId: 0,
            ItemId: 0
        }, 0]
    }
    FOo() {
        this.Aji(), this.Cji.SetMaxState(this.WeaponInstance.IsLevelMax())
    }
    __d() {
        let e = !1,
            t = !1,
            i = !1;
        for (const o of this.POo) {
            var r = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(o.IncId);
            r && (!e && ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(r) && (e = !0), !t &&
                    ModelManager_1.ModelManager.WeaponModel.IsWeaponHighLevel(r) && (t = !0), !i) &&
                ModelManager_1.ModelManager.WeaponModel.IsWeaponHighResonanceLevel(r) && (i = !0)
        }
        var n, s = [];
        return e && (n = ConfigManager_1.ConfigManager.TextConfig.GetTextById("WeaponHighQuality"), s.push(n)),
            t && (n = ConfigManager_1.ConfigManager.TextConfig.GetTextById("WeaponHasLevelUp"), s.push(n)), i &&
            (n = ConfigManager_1.ConfigManager.TextConfig.GetTextById("WeaponHasResonance"), s.push(n)), s
    }
    u_d() {
        let e = void 0;
        var t = this.vji.GetOverExp();
        return e = 0 < t ? ModelManager_1.ModelManager.WeaponModel.GetCanChangeMaterialList(t) : new Map
    }
    a_d(e) {
        let t = void 0;
        switch (e.length) {
            case 1:
                t = 3;
                break;
            case 2:
                t = 2;
                break;
            case 3:
                t = 1
        }
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(t);
        return i.SetTextArgs(...e), i
    }
    s_d(e) {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(24);
        return t.ItemIdMap = e, t
    }
    n_d(e, t) {
        let i = void 0;
        switch (e.length) {
            case 1:
                i = 357;
                break;
            case 2:
                i = 358;
                break;
            case 3:
                i = 359
        }
        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(i);
        return r.SetTextArgs(...e), r.ItemIdMap = t, r
    }
    NOo() {
        var e = this.GOo(this.Mji);
        this.Cji.RefreshConditionText(ConfigManager_1.ConfigManager.CommonConfig.GetItemQualityById(e)
            .ConsumeFilterText)
    }
    GOo(e) {
        var t = ConfigManager_1.ConfigManager.CommonConfig.GetItemQualityList();
        return t[MathUtils_1.MathUtils.Clamp(e, 0, t.length - 1)].Id
    }
    Aji() {
        let t = 0;
        if (this.Iji(), this.POo)
            for (let e = 0; e < this.POo.length; e++) {
                var i = this.POo[e],
                    r = this.pji[e];
                r[0].IncId = i.IncId, r[0].ItemId = i.ItemId, r[1] = i.SelectedCount, t += this.xji(i) * i
                    .SelectedCount
            }
        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponExpItemListCost(this.pji);
        this.Cji.UpdateComponent(ItemDefines_1.EItemId.Gold, e, this.pji), this.vji.UpdateExp(t), this.dji
            .Update(this.vji), this.k1o()
    }
    P5e() {
        var e = this.WeaponInstance.GetWeaponConfig(),
            t = e.WeaponName,
            e = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(e.QualityId),
            e = UE.Color.FromHex(e.DropColor);
        this.GetText(4)
            .SetColor(e), this.GetText(4)
            .ShowTextNew(t)
    }
    Iji() {
        this.pji.forEach(e => {
            e[0].IncId = 0, e[0].ItemId = 0, e[1] = 0
        })
    }
    o_d() {
        UiManager_1.UiManager.IsViewOpen("ItemHintViewNew") && UiManager_1.UiManager.CloseView(
            "ItemHintViewNew")
    }
    c_d() {
        var e;
        0 < this.zuo.length && ((e = new ItemHintViewNew_1.ItemHintViewNewData)
            .CheckPriorNext = () => 0 < this.zuo.length, e.ShiftPriorItem = () => {
                var e = this.zuo.shift(),
                    t = new ItemHintDefines_1.ItemRewardInfo,
                    e = (t.ItemId = e[0].ItemId, t.ItemCount = e[1], ConfigManager_1.ConfigManager
                        .InventoryConfig.GetItemConfigData(e[0].ItemId));
                return t.Quality = e.QualityId, t
            }, e.TitleTextId = "Text_ItemReturnTitle_Text", UiManager_1.UiManager.OpenView(
                "ItemHintViewNew", e))
    }
}
exports.WeaponLevelUpView = WeaponLevelUpView;
//# sourceMappingURL=WeaponLevelUpView.js.map
