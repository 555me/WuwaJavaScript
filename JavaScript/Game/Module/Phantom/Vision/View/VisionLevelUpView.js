"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionLevelUpView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiInteractLogReport_1 = require("../../../../Ui/LogReport/UiInteractLogReport"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonItemSelectView_1 = require("../../../Common/CommonItemSelectView"),
    CommonMultipleConsumeComponent_1 = require("../../../Common/Consume/CommonMultipleConsumeComponent"),
    ItemGridConsumeComponent_1 = require("../../../Common/Consume/ItemGridConsumeComponent"),
    ExpComponent_1 = require("../../../Common/ExpTween/ExpComponent"),
    MediumItemGrid_1 = require("../../../Common/MediumItemGrid/MediumItemGrid"),
    CommonIntensifyPropExpData_1 = require("../../../Common/Model/CommonIntensifyPropExpData"),
    SelectableComponent_1 = require("../../../Common/PropItem/SelectablePropItem/SelectableComponent"),
    SelectableExpData_1 = require("../../../Common/PropItem/SelectablePropItem/SelectableExpData"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../../../Item/Data/ItemDefines"),
    ItemHintDefines_1 = require("../../../ItemHint/Data/ItemHintDefines"),
    ItemHintViewNew_1 = require("../../../ItemHint/Views/ItemHintViewNew"),
    RoleLevelUpSuccessController_1 = require("../../../RoleUi/RoleLevel/RoleLevelUpSuccessController"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../../UiModel/UiModelUtil"),
    PhantomBattleController_1 = require("../../PhantomBattle/PhantomBattleController"),
    VisionDefine_1 = require("../VisionDefine"),
    VisionIdentifyComponent_1 = require("./VisionIdentifyComponent"),
    VisionMainAttributeComponent_1 = require("./VisionMainAttributeComponent"),
    VisionNameText_1 = require("./VisionNameText");
class VisionLevelUpView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.dji = void 0, this.Cji = void 0, this.qHi = 0, this.gji = 0, this.fji = [],
            this.pji = void 0, this.vji = void 0, this.bHi = void 0, this.BHi = void 0, this.Mji = 0, this
            .NHi = !1, this.p9i = void 0, this.Ndl = !1, this.ebt = void 0, this.tBu = 0, this.iBu = void 0,
            this.rBu = void 0, this.oLt = e => {
                this.Mji = e;
                e = ConfigManager_1.ConfigManager.CommonConfig.GetItemQualityList()[this.Mji].Id;
                this.Cji.RefreshConditionText(ConfigManager_1.ConfigManager.CommonConfig.GetItemQualityById(e)
                    .ConsumeFilterText)
            }, this.Eji = e => {
                e && (UiLayer_1.UiLayer.SetShowMaskLayer("PhantomLevelUp", !1), this.Ndl = !1, e = this.Sji(),
                    this.vji = e, this.dji.UpdateInitState(e))
            }, this.yji = () => {
                this.fji = [], this.Iji(), this.Cji.UpdateComponent(ItemDefines_1.EItemId.Gold, 0, this.pji),
                    this.gji = 0, this.Gau(), this.oBu(), this.Rft(), this.Tji()
            }, this.I3a = e => {
                e === this.qHi && this.Oqe()
            }, this.f1l = () => {
                this.v1l()
            }, this.nBu = () => {
                this.Aji()
            }, this.sBu = () => {
                this.hjc()
            }, this.hjc = async () => {
                this.aBu() && this.hBu() && await this.lBu() && this.Dji()
            }, this.Dji = () => {
                const e = new Array,
                    t = new Map,
                    i = (this.e_d(e, t), this.t_d(t), this.i_d(t), () => {
                        this.r_d(e, t) || ControllerHolder_1.ControllerHolder.PhantomBattleController
                            .SendPhantomLevelUpRequest(this.qHi, e, this.tBu)
                    });
                let r = !1;
                for (const n of e)
                    if (0 < n.w5n && ModelManager_1.ModelManager.VisionEquipGroupModel
                        .CheckVisionListIfInGroup([n.w5n])) {
                        r = !0;
                        break
                    } var o;
                r ? ((o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(247))
                        .FunctionMap.set(2, () => {
                            i()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)) :
                    i()
            }, this.Uji = () => {
                this.fji = [], this.Aji()
            }, this.Pji = () => {
                var t = ConfigManager_1.ConfigManager.CommonConfig.GetItemQualityList()[this.Mji].Id,
                    i = ModelManager_1.ModelManager.PhantomBattleModel,
                    r = i.GetVisionLevelUpMaterialUseType(),
                    t = i.GetSortedExpMaterialList(this.qHi, t, 0 === r);
                if (0 === t.length) ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                    "RoleNoMaterial");
                else {
                    const s = new Array;
                    t.forEach(e => {
                        e = {
                            IncId: e.GetUniqueId(),
                            ItemId: e.GetConfigId(),
                            Count: e.GetCount(),
                            SelectedCount: 0
                        };
                        s.push(e)
                    });
                    r = 1 === i.GetVisionLevelUpMaterialPutInMode();
                    let e = 0;
                    if (r) {
                        var t = CommonParamById_1.configCommonParamById.GetIntArrayConfig(
                                "VisionLevelStageList"),
                            o = this.vji.GetCurrentLevel(),
                            n = this.vji.GetCurrentMaxLevel();
                        for (const a of t) {
                            if (a > n) break;
                            if (a > o) {
                                e = this.vji.GetExpDistanceToLevel(a);
                                break
                            }
                        }
                    } else e = this.vji.GetExpDistanceToMax();
                    i = ModelManager_1.ModelManager.WeaponModel, t = this.Cji.GetMaxCount(), r = (r && !i
                        .CheckSatisfyExp(e, t, s, this.xji) && ScrollingTipsController_1
                        .ScrollingTipsController.ShowTipsByTextId("Text_EchoMaterialLack_Text"), i
                        .AutoAddExpItem(e, t, s, this.xji));
                    this.fji = r, this.Aji()
                }
            }, this.wji = (t, i) => {
                for (let e = this.fji.length - 1; 0 <= e; e--) this.fji[e].ItemId === i && this.fji[e]
                    .IncId === t && (this.fji[e].SelectedCount--, 0 === this.fji[e].SelectedCount) && this
                    .fji.splice(e, 1);
                this.Aji()
            }, this.Bji = () => {
                this.bji(0, 0)
            }, this.bji = (e, t) => {
                var i = new CommonItemSelectView_1.CommonItemSelectViewOpenViewData,
                    r = ModelManager_1.ModelManager.PhantomBattleModel.GetExpMaterialList(this.qHi),
                    o = ControllerHolder_1.ControllerHolder.PhantomBattleController
                    .GetPhantomItemDataByUniqueId(this.qHi),
                    n = new CommonIntensifyPropExpData_1.CommonIntensifyPropExpData,
                    o = (n.CurrentExp = o.GetExp(), n.CurrentLevel = o.GetPhantomLevel(), n
                        .CurrentMaxLevel = ControllerHolder_1.ControllerHolder.PhantomBattleController
                        .GetMaxLevel(this.qHi), n.MaxExpFunction = this.qji, n.GetItemExpFunction = this
                        .xji, this.fji),
                    r = (i.ItemDataBaseList = r, i.SelectedDataList = o, i.UseWayId = 26, i.ExpData = n,
                        new SelectableComponent_1.SelectableComponentData);
                r.IsSingleSelected = !1, r.MaxSelectedGridNum = this.Cji.GetMaxCount(), (i
                        .SelectableComponentData = r)
                    .OnChangeSelectedFunction = this.AMt, UiManager_1.UiManager.OpenView(
                        "CommonItemSelectViewRight", i)
            }, this.qji = e => {
                var t = ControllerHolder_1.ControllerHolder.PhantomBattleController
                    .GetPhantomItemDataByUniqueId(this.qHi),
                    t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomInstanceByItemId(t
                        .GetConfigId());
                return ConfigManager_1.ConfigManager.PhantomBattleConfig
                    .GetPhantomLevelExpByGroupIdAndLevel(t.PhantomItem.LevelUpGroupId, e + 1)
            }, this.AMt = (e, t) => {
                this.fji = e, this.vji = t, this.Aji()
            }, this.xji = e => {
                var t = ControllerHolder_1.ControllerHolder.PhantomBattleController
                    .GetPhantomItemDataByUniqueId(e.IncId);
                return t ? t.GetEatFullExp() : ConfigManager_1.ConfigManager.PhantomBattleConfig
                    .GetPhantomExpItemById(e.ItemId)
                    .Exp
            }, this.OnClickLockToggle = () => {
                var e = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(this.qHi);
                void 0 !== e && ControllerHolder_1.ControllerHolder.InventoryController.ItemLockRequest(this
                    .qHi, !e.GetIsLock())
            }, this.OnClickDeprecateToggle = () => {
                var e = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(this.qHi);
                void 0 !== e && ControllerHolder_1.ControllerHolder.InventoryController
                    .ItemDeprecateRequest(this.qHi, !e.GetIsDeprecated())
            }, this.wYt = e => {
                this.ebt?.SetSelected(!1, !0);
                var t = ControllerHolder_1.ControllerHolder.PhantomBattleController
                    .GetPhantomItemDataByUniqueId(this.qHi)
                    .GetCurrentIdentifyCostId(),
                    i = ModelManager_1.ModelManager.InventoryModel.GetItemDataBaseByConfigId(t);
                let r = 0;
                void 0 !== (r = 0 < i.length ? i[0].GetUniqueId() : r) && 0 < r ? ControllerHolder_1
                    .ControllerHolder.ItemController.OpenItemTipsByItemUid(r, t) : ControllerHolder_1
                    .ControllerHolder.ItemController.OpenItemTipsByItemId(t)
            }, this._Bu = () => {
                let e = void 0,
                    t = !1,
                    i = !1;
                switch (this.iBu) {
                    case 0:
                        e = "PrefabTextItem_1704419995_Text";
                        break;
                    case 1:
                        e = "IdentifyText";
                        break;
                    case 2:
                        e = "TuneEchoesProject_Button2";
                        break;
                    case 3:
                        e = "TuneEchoesProject_Button4", t = !0;
                        break;
                    case 4:
                        e = "PrefabTextItem_1826757657_Text", t = !0;
                        break;
                    case 5:
                        e = "PrefabTextItem_183779057_Text", t = !0, i = !0;
                        break;
                    default:
                        e = "PrefabTextItem_1704419995_Text"
                }
                this.uBu(t, i, e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIExtendToggle],
            [6, UE.UIExtendToggle],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.OnClickLockToggle],
            [6, this.OnClickDeprecateToggle]
        ]
    }
    async OnBeforeStartAsync() {
        this.BHi = new VisionIdentifyComponent_1.LevelUpIdentifyComponent(this.GetItem(3)), await this.BHi.Init(
            this.GetViewName());
        var e = new CommonMultipleConsumeComponent_1.CommonMultipleConsumeFunction;
        e.StrengthFunction = this.sBu, e.MaterialItemFunction = this.bji, e.ItemClickFunction = this.Bji, e
            .ReduceItemFunction = this.wji, e.AutoFunction = this.Pji, e.DeleteSelectFunction = this.Uji, this
            .Cji = new ItemGridConsumeComponent_1.ItemGridConsumeComponent(this.GetItem(2), e,
                "VisionLevelUpView", !0), await this.Cji.Init(), this.Cji.SetActive(!0), this.bHi =
            new VisionMainAttributeComponent_1.VisionMainAttributeComponent, await this.bHi.CreateByActorAsync(
                this.GetItem(1)
                .GetOwner())
    }
    OnStart() {
        this.dji = new ExpComponent_1.ExpComponent(this.GetItem(0), !1), this.dji.Init(), this.dji
            .SetLevelFormatText("VisionLevel"), this.dji.BindPlayCompleteCallBack(this.Eji), this.Cji
            .InitFilter(0, this.oLt), this.Cji.SetConsumeTexture(ItemDefines_1.EItemId.Gold), this.Cji
            .SetSettingButtonVisible(!0), this.Cji.BindSettingButtonRedDot("VisionLevelUpSetting"), this.Cji
            .SetSettingButtonClickCallBack(() => {
                var e = ModelManager_1.ModelManager.RedDotModel.GetRedDot("VisionLevelUpSetting");
                e && e.IsRedDotActive() && PhantomBattleController_1.PhantomBattleController
                    .RecordVisionLevelUpSettingRedDot(), UiManager_1.UiManager.OpenView(
                        "VisionLevelUpSettingPopView")
            });
        var t = this.Cji.GetMaxCount();
        this.pji = new Array(t);
        for (let e = 0; e < t; e++) this.pji[e] = [{
            IncId: 0,
            ItemId: 0
        }, 0];
        this.p9i = new VisionNameText_1.VisionNameText(this.GetText(4))
    }
    Tji() {
        var e = ModelManager_1.ModelManager.PhantomBattleModel.GetCachePhantomLevelUpData(),
            t = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(this
                .qHi),
            i = t.GetPhantomLevel();
        (e.Level !== i || e.SubProp.length < t.GetPhantomSubProp()
            .length) && (i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionLevelUpDelay(),
            TimerSystem_1.GameplayTimerSystem.Delay(() => {
                var e = UiSceneManager_1.UiSceneManager.GetVisionSkeletalHandle()
                    ?.Model,
                    e = (e && UiModelUtil_1.UiModelUtil.SetRenderingMaterial(e, "VisionStepupController"),
                        ModelManager_1.ModelManager.PhantomBattleModel.GetLevelUpSuccessData(this.qHi)),
                    e = (e.ClickFunction = () => {
                            UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(5), this.o_d()
                        }, RoleLevelUpSuccessController_1.RoleLevelUpSuccessController
                        .OpenSuccessAttributeView(e), new ItemHintViewNew_1.ItemHintViewNewData);
                e.CheckPriorNext = () => 0 < ModelManager_1.ModelManager.PhantomBattleModel
                    .GetTempSaveItemList()
                    .length, e.ShiftPriorItem = () => {
                        var e = ModelManager_1.ModelManager.PhantomBattleModel.ShiftTempSaveItemList(),
                            t = new ItemHintDefines_1.ItemRewardInfo,
                            e = (t.ItemId = e[0].ItemId, t.ItemCount = e[1], ConfigManager_1.ConfigManager
                                .InventoryConfig.GetItemConfigData(e[0].ItemId));
                        return t.Quality = e.QualityId, t
                    }, e.TitleTextId = "Text_ItemReturnTitle_Text", UiManager_1.UiManager.OpenView(
                        "ItemHintViewNew", e)
            }, i))
    }
    o_d() {
        UiManager_1.UiManager.IsViewOpen("ItemHintViewNew") && UiManager_1.UiManager.CloseView(
            "ItemHintViewNew")
    }
    Gau() {
        0 < this.vji.GetCurrentAddExp() && (UiLayer_1.UiLayer.SetShowMaskLayer("PhantomLevelUp", !0), this
            .Ndl = !0, this.dji.PlayExpTween(this.vji))
    }
    Gji(e) {
        this.qHi = e;
        e = this.Sji();
        this.dji.UpdateInitState(e), this.AMt([], e)
    }
    Sji() {
        var e = new CommonIntensifyPropExpData_1.CommonIntensifyPropExpData,
            t = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(this
                .qHi),
            t = (e.CurrentExp = t.GetExp(), e.CurrentLevel = t.GetPhantomLevel(), e.CurrentMaxLevel =
                ControllerHolder_1.ControllerHolder.PhantomBattleController.GetMaxLevel(this.qHi), e
                .MaxExpFunction = this.qji, SelectableExpData_1.SelectableExpData.PhraseData(e));
        return t
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhantomLevelUp, this.yji), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange, this.I3a), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnVisionLevelUpMaterialPutInModeChange, this.f1l),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionLevelUpIdentifyChange, this.nBu),
            this.NHi = !0, this.qHi = this.ExtraParams, this.gji = 0, this.Gji(this.qHi), this.P5e(), this
        .Oqe(), this.v1l()
    }
    P5e() {
        var e = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(this
            .qHi);
        this.p9i.Update(e)
    }
    Rft() {
        var e = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(this
                .qHi),
            t = e.GetLevelUpPreviewData(e.GetPhantomLevel() + this.gji),
            t = (this.bHi.Update(t), e.GetLevelSubPropPreviewData(e.GetPhantomLevel(), e.GetPhantomLevel() +
                this.gji));
        this.BHi.Update(t, !1), this.BHi.GetRootItem()
            .SetUIActive(0 < t.length)
    }
    Oqe() {
        var e, t = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(this.qHi);
        void 0 !== t && (e = t.GetIsLock() ? 0 : 1, this.GetExtendToggle(5)
            .SetToggleState(e, !1), e = t.GetIsDeprecated() ? 1 : 0, this.GetExtendToggle(6)
            .SetToggleState(e, !1))
    }
    v1l() {
        var e = ModelManager_1.ModelManager.PhantomBattleModel.GetVisionLevelUpMaterialPutInMode();
        this.Cji?.UpdateAutoSelectTextByTextId(0 === e ? "Text_QuickInsertion_Text" :
            "Text_StageInsertion_Text")
    }
    cBu(e) {
        var t = 1 === ModelManager_1.ModelManager.PhantomBattleModel.GetVisionLevelUpIdentify(),
            e = e.GetQuality() > VisionDefine_1.CANNOTLEVELSUBQUALITY;
        return t && e
    }
    dSe() {
        this.NHi && (this.NHi = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhantomLevelUp,
            this.yji), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange,
            this.I3a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnVisionLevelUpMaterialPutInModeChange, this.f1l), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.OnVisionLevelUpIdentifyChange, this.nBu))
    }
    OnBeforeHide() {
        this.dSe()
    }
    aBu() {
        return 0 !== this.fji?.length || 0 !== this.iBu || (ControllerHolder_1.ControllerHolder
            .GenericPromptController.ShowPromptByCode("VisionNotSelectItem"), !1)
    }
    hBu() {
        return !!this.Cji.GetEnoughMoney() || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
            "WeaponNoEnoughMoneyText"), !1)
    }
    async lBu() {
        const e = new CustomPromise_1.CustomPromise;
        var t, i;
        return this.rBu ? 0 === this.fji.length && 332 === this.rBu ? (ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("GenericPrompt_LevelUpMaterialShort_TipsText"), e
                .SetResult(!1)) : (t = [], i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(this.rBu), t.push(this
                .tBu.toString()), i.SetTextArgs(...t), i.FunctionMap.set(2, () => {
                e.SetResult(!0)
            }), i.FunctionMap.set(1, () => {
                e.SetResult(!1)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : e.SetResult(!
            0), e.Promise
    }
    e_d(i, r) {
        this.fji.forEach(e => {
            var t = new Protocol_1.Aki.Protocol.Y5s,
                t = (t.m9n = e.SelectedCount, t.w5n = e.IncId, t.L8n = e.ItemId, i.push(t),
                    ControllerHolder_1.ControllerHolder.PhantomBattleController
                    .GetPhantomItemDataByUniqueId(e.IncId));
            t && (e = t.GetIdentifyBackItem(), this.Rji(e, r))
        })
    }
    t_d(e) {
        var t, i, r;
        0 < this.tBu && (t = (r = ControllerHolder_1.ControllerHolder.PhantomBattleController
                .GetPhantomItemDataByUniqueId(this.qHi))
            .GetCurrentIdentifyCostId(), i = e.get(t), r = r.GetCurrentIdentifyCostValue(), r = this.tBu *
            r, i && r < i ? e.set(t, i - r) : e.delete(t))
    }
    i_d(e) {
        var t = this.vji.GetOverExp();
        0 < t && (t = ModelManager_1.ModelManager.PhantomBattleModel.CalculateExpBackItem(t), this.Rji(t, e))
    }
    r_d(e, t) {
        if (ModelManager_1.ModelManager.PhantomBattleModel.LevelUpConfirmTipsNotShow) return !1;
        let i = !1,
            r = !1,
            o = !1;
        for (const _ of this.fji) {
            var n = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(_
                .IncId);
            n && (!i && ModelManager_1.ModelManager.PhantomBattleModel.IsVisionHighQuality(n) && (i = !0), !r &&
                    ModelManager_1.ModelManager.PhantomBattleModel.IsVisionHighLevel(n) && (r = !0), !o) &&
                ModelManager_1.ModelManager.PhantomBattleModel.IsVisionHighRare(n) && (o = !0)
        }
        var s = [],
            a = (i && (a = ConfigManager_1.ConfigManager.TextConfig.GetTextById("VisionHighQuality"), s.push(
                a)), r && (a = ConfigManager_1.ConfigManager.TextConfig.GetTextById("VisionHighLevel"), s.push(
                    a)), o && (a = ConfigManager_1.ConfigManager.TextConfig.GetTextById("VisionHighRare"), s
                    .push(a)), 0 < t.size),
            h = 0 < s.length;
        let l = void 0;
        return a && h ? l = this.n_d(s, t) : a ? l = this.s_d(t) : h && (l = this.a_d(s)), !!l && (l
            .HasToggle = !0, l.ToggleText = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "Text_PhantomLevelUpTips_Text"), l.SetToggleFunction(e => {
                ModelManager_1.ModelManager.PhantomBattleModel.LevelUpConfirmTipsNotShow = e
            }), l.FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.PhantomBattleController.SendPhantomLevelUpRequest(
                    this.qHi, e, this.tBu)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(l), !0)
    }
    a_d(e) {
        let t = void 0;
        switch (e.length) {
            case 1:
                t = 127;
                break;
            case 2:
                t = 126;
                break;
            case 3:
                t = 125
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
                i = 354;
                break;
            case 2:
                i = 355;
                break;
            case 3:
                i = 356
        }
        var r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(i);
        return r.SetTextArgs(...e), r.ItemIdMap = t, r
    }
    Rji(e, r) {
        e.forEach((e, t) => {
            let i = r.get(t);
            i = i || 0, i += e, r.set(t, i)
        })
    }
    Aji() {
        let t = 0;
        if (this.Iji(), this.fji)
            for (let e = 0; e < this.fji.length; e++) {
                var i = this.fji[e],
                    r = this.pji[e];
                r[0].IncId = i.IncId, r[0].ItemId = i.ItemId, r[1] = i.SelectedCount, t += this.xji(i) * i
                    .SelectedCount
            }
        this.vji.UpdateExp(t), this.dji.Update(this.vji), this.gji = this.vji.GetArrivedLevel() - this.vji
            .GetCurrentLevel();
        var e = this.vji.GetExpDistanceToMax(),
            e = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetLevelUpNeedCost(Math.min(t, e));
        this.Cji.UpdateComponent(ItemDefines_1.EItemId.Gold, e, this.pji), this.oBu(), this.Rft()
    }
    Iji() {
        this.pji.forEach(e => {
            e[0].IncId = 0, e[0].ItemId = 0, e[1] = 0
        })
    }
    OnBeforeDestroy() {
        this.dSe(), this.bHi.Destroy(), this.BHi.Destroy(), this.o_d(), this.Ndl && UiLayer_1.UiLayer
            .SetShowMaskLayer("PhantomLevelUp", !1)
    }
    oBu() {
        var e, t = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(this
            .qHi);
        t && (e = this.cBu(t), this.dBu(t, e), this.mBu(t, e))
    }
    mBu(r, o) {
        if (this.tBu = 0, this.rBu = void 0, o) {
            for (const h of r.GetLevelSubPropPreviewData(r.GetPhantomLevel(), r.GetPhantomLevel() + this.gji))
                2 !== h.SlotState && 1 !== h.SlotState || (this.tBu += 1);
            this.ebt || (this.ebt = new MediumItemGrid_1.MediumItemGrid, this.ebt.Initialize(this.GetItem(10)
                .GetOwner()), this.ebt.BindOnExtendToggleStateChanged(this.wYt));
            const a = r.GetCurrentIdentifyCostId();
            var o = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(a),
                o = {
                    Type: 4,
                    ItemConfigId: a,
                    StarLevel: o.QualityId
                },
                n = r.GetCurrentIdentifyCostValue(),
                s = ModelManager_1.ModelManager.InventoryModel.GetItemDataBaseByConfigId(a);
            let e = 0,
                i = (0 < s.length && (e = s[0].GetCount()), 0);
            if (0 < this.tBu) {
                i = n * this.tBu;
                const l = new Map,
                    a = (this.fji.forEach(e => {
                        var e = ControllerHolder_1.ControllerHolder.PhantomBattleController
                            .GetPhantomItemDataByUniqueId(e.IncId);
                        e && (e = e.GetIdentifyBackItem(), this.Rji(e, l))
                    }), r.GetCurrentIdentifyCostId());
                s = l.get(a);
                let t = e;
                s && (i = Math.max(0, i - s), t += s), t < n ? this.rBu = 332 : t < this.tBu * n && (this.rBu =
                    333);
                for (let e = this.tBu; 0 <= e; e--)
                    if (t >= e * n) {
                        this.tBu = e;
                        break
                    }
            }
            let t = void 0;
            t = e >= i ? "Text_CollectProgress_Text" : "Text_ItemCostNotEnough_Text", o.BottomText =
                StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t), e
                    .toString(), i.toString()), this.ebt?.Apply(o);
            r = this.fBu() * this.tBu, s = this.Cji.GetCurrentCostCount();
            this.Cji.UpdateComponent(ItemDefines_1.EItemId.Gold, r + s, this.pji)
        }
    }
    fBu() {
        return ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(this
                .qHi)
            .GetIdentifyCostItemValue()
    }
    dBu(e, t) {
        this.iBu = this.gBu(e, t), this._Bu()
    }
    gBu(e, t) {
        var i = e.GetPhantomLevel(),
            r = i === ControllerHolder_1.ControllerHolder.PhantomBattleController.GetMaxLevel(this.qHi);
        let o = !1;
        var n = e.GetLevelSubPropData(i);
        for (const l of n)
            if (1 === l.SlotState) {
                o = !0;
                break
            } let s = !0;
        for (const _ of n)
            if (3 !== _.SlotState) {
                s = !1;
                break
            } let a = !1;
        for (const m of e.GetLevelSubPropPreviewData(i, i + this.gji))
            if (2 === m.SlotState) {
                a = !0;
                break
            } n = 0 < this.fji.length;
        let h = 0;
        for (const C of [{
                Condition: t && o && !n,
                State: 1
            }, {
                Condition: t && o && n,
                State: 2
            }, {
                Condition: t && !o && a,
                State: 2
            }, {
                Condition: t && r && o,
                State: 3
            }, {
                Condition: t && r && s,
                State: 5
            }, {
                Condition: !t && r,
                State: 4
            }]) C.Condition && (h = C.State);
        return h
    }
    uBu(e, t, i) {
        var r = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(this
                .qHi),
            e = {
                LevelUp: {
                    CostRoot: !e,
                    StrengthEnable: !e,
                    MaxEnable: e,
                    ConsumeEnable: !e,
                    MaxLevelTipsEnable: e,
                    ShouldShowMaxText: e,
                    IdentifyItemEnable: !1,
                    MaxLevelTipsTextEnable: !1
                },
                LevelUpIdentify: {
                    CostRoot: !t,
                    StrengthEnable: !t,
                    MaxEnable: e && t,
                    ConsumeEnable: !e,
                    MaxLevelTipsEnable: e,
                    ShouldShowMaxText: e && t,
                    IdentifyItemEnable: !t,
                    MaxLevelTipsTextEnable: !t
                }
            },
            t = this.cBu(r) ? e.LevelUpIdentify : e.LevelUp;
        this.Cji?.SetCostRootItemState(t.CostRoot), this.Cji?.SetStrengthItemEnable(t.StrengthEnable), this.Cji
            ?.SetMaxItemEnable(t.MaxEnable), this.Cji?.SetConsumeListEnable(t.ConsumeEnable), this.GetItem(11)
            ?.SetUIActive(t.MaxLevelTipsEnable), this.GetItem(9)
            ?.SetUIActive(t.IdentifyItemEnable), this.GetItem(12)
            ?.SetUIActive(t.MaxLevelTipsTextEnable), t.ShouldShowMaxText ? this.Cji?.SetMaxItemText(i) : this
            .Cji?.SetStrengthItemText(i)
    }
}
exports.VisionLevelUpView = VisionLevelUpView;
//# sourceMappingURL=VisionLevelUpView.js.map
