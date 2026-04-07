"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillTreeInfoItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollView_1 = require("../../Util/ScrollView/GenericScrollView"),
    RoleBackgroundMusicSwitchItem_1 = require("../Component/RoleBackgroundMusicSwitchItem"),
    CostMediumItemGrid_1 = require("../RoleBreach/CostMediumItemGrid"),
    RoleController_1 = require("../RoleController"),
    CommonAttributeData_1 = require("../View/ViewData/CommonAttributeData"),
    RoleSkillInputPanel_1 = require("./RoleSkillInputPanel"),
    RoleSkillTreeAttributeItem_1 = require("./RoleSkillTreeAttributeItem"),
    RoleSkillTreeInfoItemData_1 = require("./RoleSkillTreeInfoItemData");
class RoleSkillTreeInfoItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.GWd = new RoleSkillTreeInfoItemData_1.RoleSkillTreeInfoItemData, this.Bmo = void 0, this.bmo = void 0, this.wmo = 0, this.B9l = 0, this.G9l = 0, this.ESo = void 0, this.O9l = void 0, this.qmo = void 0, this.Gmo = void 0, this.lqe = void 0, this.p9t = void 0, this.Nmo = void 0, this.RoleBackgroundMusicSwitchItem = void 0, this.vmo = !1, this.Omo = !1, this.kmo = 1, this.Fmo = [], this.Vmo = [], this.SPe = void 0, this.OnBackBtnCallBack = void 0, this.Dcl = 0, this.Rif = void 0, this.g9f = !1, this.O$f = !1, this.yzi = void 0, this.hAC = void 0, this.OnCommonItemCountAnyChange = () => {
            this.Refresh()
        }, this.pFe = () => {
            this.OnBackBtnCallBack?.()
        }, this.Wmo = t => {
            this.Omo = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleSkillInputPanelVisible, this.Omo), t ? (this.kmo = 2, this.ShowLeftPanelByTabType(this.kmo)) : this.Kmo(this.kmo, t), this.Qmo(t)
        }, this.Pcl = t => {
            1 === this.Dcl ? ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc = t : ModelManager_1.ModelManager.RoleModel.IsShowSkillResume = t, this.Update(this.GWd)
        }, this.Xmo = () => {
            this.Omo = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleSkillInputPanelVisible, this.Omo), this.GetExtendToggle(19).SetToggleState(0), this.$mo(), this.Qmo(!1)
        }, this.Ymo = () => {
            this.Omo = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleSkillInputPanelVisible, this.Omo), this.GetExtendToggle(19).SetToggleState(0), this.Jmo(), this.Qmo(!1)
        }, this.zmo = () => {
            this.kmo = 1, this.ShowLeftPanelByTabType(this.kmo)
        }, this.Zmo = () => {
            this.kmo = 2, this.ShowLeftPanelByTabType(this.kmo)
        }, this.edo = () => {
            var t = this.Bmo.GetSkillNodeLevel(this.bmo),
                t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId, t + 1);
            if (t)
                for (var [i, e] of t)
                    if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i) < e) return i = {
                        SelectedItemList: this.Rgm(),
                        ClickConfirm: () => {
                            this.Pgm()
                        },
                        BelongView: "RoleSkillTreeInfoView"
                    }, void UiManager_1.UiManager.OpenView("SynthesisTipsInfoView", i, (t, i) => {
                        t && void 0 !== this.yzi && this.yzi.AddChildViewById(i)
                    });
            this.Pgm()
        }, this.tdo = () => {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(172);
            const i = this.GWd.RoleId;
            t.FunctionMap.set(2, () => {
                UiManager_1.UiManager.CloseView("RoleSkillTreeInfoView"), UiManager_1.UiManager.NormalResetToView("RoleRootView"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SelectRoleTabOutside, "RoleAttributeTabView", i)
            }), t.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        }, this.ido = () => {
            var t = new CostMediumItemGrid_1.CostMediumItemGrid;
            return t.BindOnExtendToggleClicked(t => {
                t = t.Data;
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(t.ItemId), ModelManager_1.ModelManager.ComposeModel.ComposeSelectItem = t, ModelManager_1.ModelManager.ComposeModel.ComposeSkipSourceView = "RoleSkillTreeInfoView", ModelManager_1.ModelManager.InventoryModel.SetItemNeedCount(t.Count - t.SelectedCount)
            }), t.BindOnCanExecuteChange(() => !1), t
        }, this.OWe = (t, i, e) => {
            var i = new RoleSkillTreeAttributeItem_1.RoleSkillTreeAttributeItem(i),
                s = this.Fmo[e],
                h = e < this.Vmo.length ? this.Vmo[e] : void 0;
            return i.Refresh(s, h), i.SetNextLevelItem(this.Omo), {
                Key: e,
                Value: i
            }
        }, this.lAC = () => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 95, "ClickBranchDetailBtn"), this.hAC && (this.hAC.IsShowOrShowing ? this.hAC.Hide() : this.hAC.Show())
        }, this.OnRoleSkillBranchChanged = () => {
            this.C9f(), this.Refresh()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [9, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIExtendToggle],
            [5, UE.UIExtendToggle],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIHorizontalLayout],
            [12, UE.UITexture],
            [13, UE.UIText],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIText],
            [17, UE.UIItem],
            [18, UE.UIText],
            [19, UE.UIExtendToggle],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIButtonComponent],
            [25, UE.UIButtonComponent],
            [26, UE.UIButtonComponent],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIButtonComponent],
            [30, UE.UIExtendToggle],
            [31, UE.UIItem],
            [32, UE.UIText],
            [33, UE.UIText],
            [34, UE.UIItem],
            [35, UE.UIItem],
            [36, UE.UIText],
            [37, UE.UIButtonComponent],
            [38, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.zmo],
            [5, this.Zmo],
            [19, this.Wmo],
            [24, this.pFe],
            [25, this.Xmo],
            [26, this.tdo],
            [29, this.Ymo],
            [30, this.Pcl],
            [37, this.lAC]
        ]
    }
    async OnBeforeStartAsync() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.Nmo = new RoleSkillInputPanel_1.RoleSkillInputPanel;
        var t = this.GetItem(28).GetOwner(),
            i = (this.RoleBackgroundMusicSwitchItem = new RoleBackgroundMusicSwitchItem_1.RoleBackgroundMusicSwitchItem, this.GetItem(34).GetOwner()),
            e = (this.hAC = new BranchDetailItem, this.GetItem(38));
        await Promise.all([this.Nmo.CreateThenShowByActorAsync(t), this.RoleBackgroundMusicSwitchItem.CreateThenShowByActorAsync(i), this.hAC.CreateByResourceIdAsync("UiItem_RoleTagDetail", e)])
    }
    OnStart() {
        this.qmo = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11), this.ido), this.Gmo = new GenericScrollView_1.GenericScrollView(this.GetScrollViewWithScrollbar(8), this.OWe), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(21)), this.lqe.SetCurrencyItemList([ItemDefines_1.EItemId.Gold]), this.lqe.SetCurrencyItemVisible(!0), this.p9t = new ButtonItem_1.ButtonItem(this.GetItem(14)), this.p9t.SetFunction(this.edo), this.GetItem(20).SetUIActive(!1), this.SetItemIcon(this.GetTexture(12), ItemDefines_1.EItemId.Gold), this.xcl();
        var t = this.OpenParam;
        this.GWd = t, this.kmo = 1, ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlink(this.GetText(10), 1, 4, 2)
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(10))
    }
    xcl() {
        var t;
        this.Dcl = ModelManager_1.ModelManager.RoleModel.GetRoleSkillDescType(), 1 === this.Dcl ? (t = ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc ? 1 : 0, this.GetExtendToggle(30).SetToggleState(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(33), "MultiplayerSkillDescription_text")) : (t = ModelManager_1.ModelManager.RoleModel.IsShowSkillResume ? 1 : 0, this.GetExtendToggle(30).SetToggleState(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(33), "SkillBriefDescription_text"))
    }
    Pgm() {
        var t = this.bmo.NodeType;
        1 === t || 2 === t ? RoleController_1.RoleController.SendPbUpLevelSkillRequest(this.GWd.RoleId, this.GWd.SkillNodeId) : RoleController_1.RoleController.SendRoleActivateSkillRequest(this.GWd.RoleId, this.GWd.SkillNodeId)
    }
    Rgm() {
        return this.Rif ?? []
    }
    Update(t) {
        this.GWd = t, this.bmo = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(this.GWd.SkillNodeId), this.wmo = this.bmo.SkillId, this.B9l = ModelManager_1.ModelManager.RoleModel.GetUpgradeSkillIdIfUpgraded(this.wmo, this.GWd.RoleId), this.G9l = 0 < this.B9l ? this.B9l : this.wmo, this.ESo = 0 < this.wmo ? ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(this.wmo) : void 0, this.O9l = 0 < this.G9l ? ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(this.G9l) : void 0;
        let i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.GWd.RoleId);
        i = i || ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.GWd.RoleId), this.Bmo = i.GetSkillData(), this.Nmo?.Refresh(i.GetRoleId(), i.IsTrialRole(), !0), this.Refresh(), i.IsTrialRole() && this.rdo(), this.C9f()
    }
    Refresh() {
        switch (ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(this.GWd.SkillNodeId).NodeType) {
            case 4:
                this.ndo();
                break;
            case 3:
                this.sdo();
                break;
            case 2:
                this.ado();
                break;
            case 1:
                this.hdo()
        }
        this.RefreshRoleBackgroundMusicSwitchItem()
    }
    rdo() {
        this.GetItem(22).SetUIActive(!1), this.GetItem(17).SetUIActive(!1), this.GetItem(15).SetUIActive(!1), this.p9t.SetActive(!1), this.GetExtendToggle(19).RootUIComp.SetUIActive(!1), this.lqe.SetCurrencyItemVisible(!1)
    }
    ndo() {
        this.vmo = !0, this.kmo = 1, this.GetText(3).SetUIActive(!1), this.GetItem(6).SetUIActive(!1), this.GetExtendToggle(19).RootUIComp.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "SkillType_AttributeNode_TypeName");
        var t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(this.GWd.SkillNodeId);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.PropertyNodeTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), t.PropertyNodeDescribe, ...t.PropertyNodeParam), this.GetText(10).bBestFit = !1, this.ldo(), this._do()
    }
    sdo() {
        this.vmo = !1, this.kmo = 1, this.GetText(3).SetUIActive(!1), this.GetItem(6).SetUIActive(!1), this.GetExtendToggle(19).RootUIComp.SetUIActive(!1), this.Jlo(), this.ldo(), this._do()
    }
    hdo() {
        this.vmo = !1, this.udo(), this._do()
    }
    ado() {
        this.vmo = !1, this.udo(), this._do()
    }
    udo() {
        this.GetText(3).SetUIActive(!0), this.GetItem(6).SetUIActive(!0);
        var t = ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(this.GWd.RoleId, this.GWd.SkillNodeId),
            i = this.ESo.MaxSkillLevel;
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(3), "RoleResonanceLevel", t), t === i ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(32), "PrefabTextItem_3463157315_Text") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(32), "PrefabTextItem_SkillNext_Text"), this.Jlo(), this.cdo()
    }
    Jlo() {
        var t, i;
        this.O9l && (t = this.O9l, (i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTypeNameLocalText(t.SkillType)) && this.GetText(2).SetText(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.SkillName), i = this.GetText(10), 1 === this.Dcl ? ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.MultiSkillDescribe, ...t.MultiSkillDetailNum) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.SkillDescribe, ...t.SkillDetailNum) : ModelManager_1.ModelManager.RoleModel.IsShowSkillResume ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.SkillResume, ...t.SkillResumeNum) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.SkillDescribe, ...t.SkillDetailNum), i.bBestFit = !1)
    }
    _do() {
        let t = void 0;
        t = this.O9l ? this.O9l.Icon : this.bmo.PropertyNodeIcon;
        var i = this.GetTexture(1),
            e = this.GetSprite(0);
        this.vmo ? (i.SetUIActive(!0), e.SetUIActive(!1), this.SetTextureByPath(t, i)) : (i.SetUIActive(!1), e.SetUIActive(!0), this.SetSpriteByPath(t, e, !1))
    }
    Pke(i = 1) {
        i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId, i);
        if (i && 0 !== i.size) {
            this.GetItem(22).SetUIActive(!0), this.GetItem(23).SetUIActive(!0);
            var e, s, h, r = [];
            let t = 0;
            for ([e, s] of i) e === ItemDefines_1.EItemId.Gold ? t = s : (h = {
                ItemId: e,
                IncId: 0,
                Count: s,
                SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(e)
            }, r.push(h));
            this.Rif = r.map(t => ({
                ...t
            })), 0 < t && this.Rif.push({
                ItemId: ItemDefines_1.EItemId.Gold,
                IncId: 0,
                Count: t,
                SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(ItemDefines_1.EItemId.Gold)
            });
            var i = this.GetText(13),
                o = (i.SetText(t.toString()), ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(ItemDefines_1.EItemId.Gold));
            i.SetChangeColor(o < t, i.changeColor), this.qmo.RefreshByData(r)
        } else this.GetItem(22).SetUIActive(!1), this.GetItem(23).SetUIActive(!1)
    }
    wgm(t) {
        var i = this.Bmo.GetSkillNodeLevel(this.bmo),
            i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId, i + 1);
        if (i)
            for (var [e, s] of i)
                if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) < s) return (e = ModelManager_1.ModelManager.ComposePopupModel.CheckOpenResult(this.Rgm())) ? this.p9t?.SetShowText("AutoSynthesis_MaterialReplenishBtn_Text") : this.p9t?.SetShowText("AutoSynthesis_MaterialMissingBtn_Text"), void this.p9t?.SetEnableClick(e);
        this.p9t?.SetLocalText(t), this.p9t?.SetEnableClick(!0)
    }
    ldo() {
        var t = this.Bmo.GetSkillTreeNodeState(this.bmo, this.GWd.RoleId);
        this.p9t.SetActive(2 === t), this.GetItem(22).SetUIActive(2 === t), this.GetItem(23).SetUIActive(2 === t), this.GetItem(17).SetUIActive(1 === t), this.GetItem(15).SetUIActive(3 === t), 3 === t ? LguiUtil_1.LguiUtil.SetLocalText(this.GetText(16), "Actived") : (this.Pke(), 2 === t ? this.wgm("RoleResonActive") : 1 === t && (t = this.Bmo.GetUnlockConditionTextId(this.bmo), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), t)), t = this.Bmo.GetSkillTreeUnsatisfiedCondition(this.bmo), this.GetButton(26).RootUIComp.SetUIActive(!(2 === t?.ConditionType)))
    }
    cdo() {
        var t, i = this.Bmo.GetSkillTreeNodeState(this.bmo, this.GWd.RoleId);
        this.p9t.SetActive(2 === i), this.GetItem(22).SetUIActive(3 !== i), this.GetItem(23).SetUIActive(3 !== i), this.GetItem(17).SetUIActive(1 === i), this.GetItem(15).SetUIActive(3 === i), this.GetExtendToggle(19).RootUIComp.SetUIActive(!0), this.mdo(), 3 === i ? LguiUtil_1.LguiUtil.SetLocalText(this.GetText(16), "RoleAlreadyMax") : (t = this.Bmo.GetSkillNodeLevel(this.bmo), this.Pke(t + 1), 2 === i ? this.wgm("RoleLevelUp") : 1 === i && (t = this.Bmo.GetUnlockConditionTextId(this.bmo), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), t)), i = this.Bmo.GetSkillTreeUnsatisfiedCondition(this.bmo), this.GetButton(26).RootUIComp.SetUIActive(!(2 === i?.ConditionType)))
    }
    ddo(t) {
        var i = new CommonAttributeData_1.CommonAttributeData,
            e = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeNameByOneSkillEffect(t);
        return i.AttrNameText = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? "", i.AttrBaseValue = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeDescriptionByOneSkillEffect(t), i
    }
    mdo() {
        this.Fmo.length = 0, this.Vmo.length = 0;
        var i = ModelManager_1.ModelManager.RoleModel.RoleSkillResponseData.GetSkillEffect().EffectDescList,
            e = void 0 !== i ? i.length : 0,
            s = ModelManager_1.ModelManager.RoleModel.RoleSkillResponseData.GetNextLevelSkillEffect()?.EffectDescList;
        for (let t = 0; t < e; t++) this.Fmo.push(this.ddo(i[t])), s && this.Vmo.push(this.ddo(s[t]));
        this.Gmo.RefreshByData(this.Fmo)
    }
    ShowLeftPanelByTabType(t) {
        1 === t ? this.odo() : this.Cdo()
    }
    odo(t = 0) {
        this.GetExtendToggle(4).SetToggleState(1), this.GetExtendToggle(5).SetToggleState(0), this.GetItem(7).SetUIActive(!0), this.GetScrollViewWithScrollbar(8).GetRootComponent().SetUIActive(!1), this.$mo(), this.Kmo(this.kmo, this.Omo), this.p9f(!0)
    }
    Cdo() {
        this.GetExtendToggle(4).SetToggleState(0), this.GetExtendToggle(5).SetToggleState(1), this.GetItem(7).SetUIActive(!1), this.GetScrollViewWithScrollbar(8).GetRootComponent().SetUIActive(!0), this.Jmo(), this.Kmo(this.kmo, this.Omo), this.p9f(!1)
    }
    Kmo(t, i) {
        2 === this.kmo ? i ? this.gdo() : this.$mo() : i ? this.fdo() : this.Jmo()
    }
    fdo() {
        this.GetItem(27).SetUIActive(!0)
    }
    Jmo() {
        this.GetItem(27).SetUIActive(!1)
    }
    gdo() {
        this.GetItem(20).SetUIActive(!0);
        for (const t of this.Gmo.GetScrollItemList()) t.SetNextLevelItem(!0)
    }
    $mo() {
        this.GetItem(20).SetUIActive(!1);
        for (const t of this.Gmo.GetScrollItemList()) t.SetNextLevelItem(!1)
    }
    Qmo(t) {
        this.SPe.StopCurrentSequence(), t ? this.SPe.PlayOrReplaySequenceByName("ViewShow") : this.SPe.PlayOrReplaySequenceByName("ViewHide")
    }
    PlayItemSequence(t) {
        this.SPe.PlayOrReplaySequenceByName(t)
    }
    async PlayItemSequenceAsync(t) {
        await this.SPe.PlaySequenceAsync(t, new CustomPromise_1.CustomPromise)
    }
    RefreshRoleBackgroundMusicSwitchItem() {
        var t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.GWd.RoleId);
        void 0 === t || t.IsTrialRole() || !t.GetRoleConfig().EnableOperateSelfBgm ? this.GetItem(34).SetUIActive(!1) : (this.GetItem(34).SetUIActive(!0), this.RoleBackgroundMusicSwitchItem?.RefreshByRoleData(t))
    }
    OnHide() {
        this.Omo = !1, this.kmo = 1, this.ShowLeftPanelByTabType(this.kmo)
    }
    GetCurSkillTabShowType() {
        return this.kmo
    }
    C9f() {
        var t, i, e, s = this.GWd.SkillNodeId;
        ModelManager_1.ModelManager.RoleModel.IsSkillNodeHasBranch(s) ? (this.g9f = !0, e = this.GWd.RoleId, i = ModelManager_1.ModelManager.RoleModel.GetSkillNodeCurrentBranchId(e, s), i = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(i), i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name), t = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchActivatedDescKey(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(36), t, i), i = 0 < ((t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(s))?.SkillBranchDescList?.length ?? 0), this.GetButton(37).RootUIComp.SetUIActive(i), i && (i = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchIndex(e), (e = t?.SkillBranchDescList?.[i]) ? this.hAC?.Refresh(e) : Log_1.Log.CheckError() && Log_1.Log.Error("Role", 95, "技能分支描述数量不匹配", ["RoleId", this.GWd.RoleId], ["SkillNodeId", s], ["BranchIndex", i]))) : this.g9f = !1
    }
    p9f(t) {
        this.GetItem(35).SetUIActive(this.O$f && this.g9f && t)
    }
    SetSkillBranchEnable(t) {
        this.O$f = t
    }
    SetParentView(t) {
        this.yzi = t
    }
}
exports.RoleSkillTreeInfoItem = RoleSkillTreeInfoItem;
class BranchDetailItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.AMo = () => {
            this.Hide()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.AMo]
        ]
    }
    Refresh(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t)
    }
}
//# sourceMappingURL=RoleSkillTreeInfoItem.js.map