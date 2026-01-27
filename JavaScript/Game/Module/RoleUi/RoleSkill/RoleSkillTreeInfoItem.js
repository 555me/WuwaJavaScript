"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillTreeInfoItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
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
        super(...arguments), this.GWd = new RoleSkillTreeInfoItemData_1.RoleSkillTreeInfoItemData, this.Bmo = void 0, this.bmo = void 0, this.wmo = 0, this.B9l = 0, this.G9l = 0, this.ESo = void 0, this.O9l = void 0, this.qmo = void 0, this.Gmo = void 0, this.lqe = void 0, this.p9t = void 0, this.Nmo = void 0, this.RoleBackgroundMusicSwitchItem = void 0, this.vmo = !1, this.Omo = !1, this.kmo = 1, this.Fmo = [], this.Vmo = [], this.SPe = void 0, this.OnBackBtnCallBack = void 0, this.Dcl = 0, this.pef = void 0, this.NFf = !1, this.T4f = !1, this.OnCommonItemCountAnyChange = () => {
            this.Refresh()
        }, this.pFe = () => {
            this.OnBackBtnCallBack?.()
        }, this.Wmo = i => {
            (this.Omo = i) ? (this.kmo = 2, this.ShowLeftPanelByTabType(this.kmo)) : this.Kmo(this.kmo, i), this.Qmo(i)
        }, this.Pcl = i => {
            1 === this.Dcl ? ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc = i : ModelManager_1.ModelManager.RoleModel.IsShowSkillResume = i, this.Update(this.GWd)
        }, this.Xmo = () => {
            this.Omo = !1, this.GetExtendToggle(19).SetToggleState(0), this.$mo(), this.Qmo(!1)
        }, this.Ymo = () => {
            this.Omo = !1, this.GetExtendToggle(19).SetToggleState(0), this.Jmo(), this.Qmo(!1)
        }, this.zmo = () => {
            this.kmo = 1, this.ShowLeftPanelByTabType(this.kmo)
        }, this.Zmo = () => {
            this.kmo = 2, this.ShowLeftPanelByTabType(this.kmo)
        }, this.edo = () => {
            var i = this.Bmo.GetSkillNodeLevel(this.bmo),
                i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId, i + 1);
            if (i)
                for (var [t, e] of i)
                    if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t) < e) return t = {
                        SelectedItemList: this.Rgm(),
                        ClickConfirm: () => {
                            this.Pgm()
                        },
                        BelongView: "RoleSkillTreeInfoView"
                    }, void UiManager_1.UiManager.OpenView("SynthesisTipsInfoView", t, (i, t) => {
                        i && UiManager_1.UiManager.GetViewByName("RoleSkillTreeInfoView")?.AddChildViewById(t)
                    });
            this.Pgm()
        }, this.tdo = () => {
            var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(172);
            const t = this.GWd.RoleId;
            i.FunctionMap.set(2, () => {
                UiManager_1.UiManager.CloseView("RoleSkillTreeInfoView"), UiManager_1.UiManager.NormalResetToView("RoleRootView"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SelectRoleTabOutside, "RoleAttributeTabView", t)
            }), i.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        }, this.ido = () => {
            var i = new CostMediumItemGrid_1.CostMediumItemGrid;
            return i.BindOnExtendToggleClicked(i => {
                i = i.Data;
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(i.ItemId), ModelManager_1.ModelManager.ComposeModel.ComposeSelectItem = i, ModelManager_1.ModelManager.ComposeModel.ComposeSkipSourceView = "RoleSkillTreeInfoView", ModelManager_1.ModelManager.InventoryModel.SetItemNeedCount(i.Count - i.SelectedCount)
            }), i.BindOnCanExecuteChange(() => !1), i
        }, this.OWe = (i, t, e) => {
            var t = new RoleSkillTreeAttributeItem_1.RoleSkillTreeAttributeItem(t),
                s = this.Fmo[e],
                h = e < this.Vmo.length ? this.Vmo[e] : void 0;
            return t.Refresh(s, h), t.SetNextLevelItem(this.Omo), {
                Key: e,
                Value: t
            }
        }, this.OnRoleSkillBranchChanged = () => {
            this.VFf(), this.Refresh()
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
            [36, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.zmo],
            [5, this.Zmo],
            [19, this.Wmo],
            [24, this.pFe],
            [25, this.Xmo],
            [26, this.tdo],
            [29, this.Ymo],
            [30, this.Pcl]
        ]
    }
    async OnBeforeStartAsync() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.Nmo = new RoleSkillInputPanel_1.RoleSkillInputPanel;
        var i = this.GetItem(28).GetOwner(),
            t = (this.RoleBackgroundMusicSwitchItem = new RoleBackgroundMusicSwitchItem_1.RoleBackgroundMusicSwitchItem, this.GetItem(34).GetOwner());
        await Promise.all([this.Nmo.CreateThenShowByActorAsync(i), this.RoleBackgroundMusicSwitchItem.CreateThenShowByActorAsync(t)])
    }
    OnStart() {
        this.qmo = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11), this.ido), this.Gmo = new GenericScrollView_1.GenericScrollView(this.GetScrollViewWithScrollbar(8), this.OWe), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(21)), this.lqe.SetCurrencyItemList([ItemDefines_1.EItemId.Gold]), this.lqe.SetCurrencyItemVisible(!0), this.p9t = new ButtonItem_1.ButtonItem(this.GetItem(14)), this.p9t.SetFunction(this.edo), this.GetItem(20).SetUIActive(!1), this.SetItemIcon(this.GetTexture(12), ItemDefines_1.EItemId.Gold), this.xcl();
        var i = this.OpenParam;
        this.GWd = i, this.kmo = 1, ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlink(this.GetText(10), 1, 4, 2)
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(10))
    }
    xcl() {
        var i;
        this.Dcl = ModelManager_1.ModelManager.RoleModel.GetRoleSkillDescType(), 1 === this.Dcl ? (i = ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc ? 1 : 0, this.GetExtendToggle(30).SetToggleState(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(33), "MultiplayerSkillDescription_text")) : (i = ModelManager_1.ModelManager.RoleModel.IsShowSkillResume ? 1 : 0, this.GetExtendToggle(30).SetToggleState(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(33), "SkillBriefDescription_text"))
    }
    Pgm() {
        var i = this.bmo.NodeType;
        1 === i || 2 === i ? RoleController_1.RoleController.SendPbUpLevelSkillRequest(this.GWd.RoleId, this.GWd.SkillNodeId) : RoleController_1.RoleController.SendRoleActivateSkillRequest(this.GWd.RoleId, this.GWd.SkillNodeId)
    }
    Rgm() {
        return this.pef ?? []
    }
    Update(i) {
        this.GWd = i, this.bmo = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(this.GWd.SkillNodeId), this.wmo = this.bmo.SkillId, this.B9l = ModelManager_1.ModelManager.RoleModel.GetUpgradeSkillIdIfUpgraded(this.wmo, this.GWd.RoleId), this.G9l = 0 < this.B9l ? this.B9l : this.wmo, this.ESo = 0 < this.wmo ? ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(this.wmo) : void 0, this.O9l = 0 < this.G9l ? ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(this.G9l) : void 0;
        let t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.GWd.RoleId);
        t = t || ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.GWd.RoleId), this.Bmo = t.GetSkillData(), this.Nmo?.Refresh(t.GetRoleId(), t.IsTrialRole(), !0), this.Refresh(), t.IsTrialRole() && this.rdo(), this.VFf()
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
                this.hdo();
                break;
            case 5:
                this.i9m()
        }
        this.RefreshRoleBackgroundMusicSwitchItem()
    }
    rdo() {
        this.GetItem(22).SetUIActive(!1), this.GetItem(17).SetUIActive(!1), this.GetItem(15).SetUIActive(!1), this.p9t.SetActive(!1), this.GetExtendToggle(19).RootUIComp.SetUIActive(!1), this.lqe.SetCurrencyItemVisible(!1)
    }
    ndo() {
        this.vmo = !0, this.kmo = 1, this.GetText(3).SetUIActive(!1), this.GetItem(6).SetUIActive(!1), this.GetExtendToggle(19).RootUIComp.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "SkillType_AttributeNode_TypeName");
        var i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(this.GWd.SkillNodeId);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), i.PropertyNodeTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), i.PropertyNodeDescribe, ...i.PropertyNodeParam), this.GetText(10).bBestFit = !1, this.ldo(), this._do()
    }
    i9m() {
        this.vmo = !1, this.kmo = 1, this.GetText(3).SetUIActive(!1), this.GetItem(6).SetUIActive(!1), this.GetExtendToggle(19).RootUIComp.SetUIActive(!1), this.Jlo(), this.ldo(), this._do()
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
        var i = ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(this.GWd.RoleId, this.GWd.SkillNodeId),
            t = this.ESo.MaxSkillLevel;
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(3), "RoleResonanceLevel", i), i === t ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(32), "PrefabTextItem_3463157315_Text") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(32), "PrefabTextItem_SkillNext_Text"), this.Jlo(), this.cdo()
    }
    Jlo() {
        var i, t;
        this.O9l && (i = this.O9l, (t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTypeNameLocalText(i.SkillType)) && this.GetText(2).SetText(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), i.SkillName), t = this.GetText(10), 1 === this.Dcl ? ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, i.MultiSkillDescribe, ...i.MultiSkillDetailNum) : LguiUtil_1.LguiUtil.SetLocalTextNew(t, i.SkillDescribe, ...i.SkillDetailNum) : ModelManager_1.ModelManager.RoleModel.IsShowSkillResume ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, i.SkillResume, ...i.SkillResumeNum) : LguiUtil_1.LguiUtil.SetLocalTextNew(t, i.SkillDescribe, ...i.SkillDetailNum), t.bBestFit = !1)
    }
    _do() {
        let i = void 0;
        i = this.O9l ? this.O9l.Icon : this.bmo.PropertyNodeIcon;
        var t = this.GetTexture(1),
            e = this.GetSprite(0);
        this.vmo ? (t.SetUIActive(!0), e.SetUIActive(!1), this.SetTextureByPath(i, t)) : (t.SetUIActive(!1), e.SetUIActive(!0), this.SetSpriteByPath(i, e, !1))
    }
    Pke(t = 1) {
        t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId, t);
        if (t && 0 !== t.size) {
            this.GetItem(22).SetUIActive(!0), this.GetItem(23).SetUIActive(!0);
            var e, s, h, r = [];
            let i = 0;
            for ([e, s] of t) e === ItemDefines_1.EItemId.Gold ? i = s : (h = {
                ItemId: e,
                IncId: 0,
                Count: s,
                SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(e)
            }, r.push(h));
            this.pef = r.map(i => ({
                ...i
            })), 0 < i && this.pef.push({
                ItemId: ItemDefines_1.EItemId.Gold,
                IncId: 0,
                Count: i,
                SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(ItemDefines_1.EItemId.Gold)
            });
            var t = this.GetText(13),
                a = (t.SetText(i.toString()), ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(ItemDefines_1.EItemId.Gold));
            t.SetChangeColor(a < i, t.changeColor), this.qmo.RefreshByData(r)
        } else this.GetItem(22).SetUIActive(!1), this.GetItem(23).SetUIActive(!1)
    }
    wgm(i) {
        var t = this.Bmo.GetSkillNodeLevel(this.bmo),
            t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId, t + 1);
        if (t)
            for (var [e, s] of t)
                if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) < s) return (e = ModelManager_1.ModelManager.ComposePopupModel.CheckOpenResult(this.Rgm())) ? this.p9t?.SetShowText("AutoSynthesis_MaterialReplenishBtn_Text") : this.p9t?.SetShowText("AutoSynthesis_MaterialMissingBtn_Text"), void this.p9t?.SetEnableClick(e);
        this.p9t?.SetLocalText(i), this.p9t?.SetEnableClick(!0)
    }
    ldo() {
        var i = this.Bmo.GetSkillTreeNodeState(this.bmo, this.GWd.RoleId);
        this.p9t.SetActive(2 === i), this.GetItem(22).SetUIActive(2 === i), this.GetItem(23).SetUIActive(2 === i), this.GetItem(17).SetUIActive(1 === i), this.GetItem(15).SetUIActive(3 === i), 3 === i ? LguiUtil_1.LguiUtil.SetLocalText(this.GetText(16), "Actived") : (this.Pke(), 2 === i ? this.wgm("RoleResonActive") : 1 === i && (i = this.Bmo.GetUnlockConditionTextId(this.bmo), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), i)), i = this.Bmo.GetSkillTreeUnsatisfiedCondition(this.bmo), this.GetButton(26).RootUIComp.SetUIActive(!(2 === i?.ConditionType)))
    }
    cdo() {
        var i, t = this.Bmo.GetSkillTreeNodeState(this.bmo, this.GWd.RoleId);
        this.p9t.SetActive(2 === t), this.GetItem(22).SetUIActive(3 !== t), this.GetItem(23).SetUIActive(3 !== t), this.GetItem(17).SetUIActive(1 === t), this.GetItem(15).SetUIActive(3 === t), this.GetExtendToggle(19).RootUIComp.SetUIActive(!0), this.mdo(), 3 === t ? LguiUtil_1.LguiUtil.SetLocalText(this.GetText(16), "RoleAlreadyMax") : (i = this.Bmo.GetSkillNodeLevel(this.bmo), this.Pke(i + 1), 2 === t ? this.wgm("RoleLevelUp") : 1 === t && (i = this.Bmo.GetUnlockConditionTextId(this.bmo), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), i)), t = this.Bmo.GetSkillTreeUnsatisfiedCondition(this.bmo), this.GetButton(26).RootUIComp.SetUIActive(!(2 === t?.ConditionType)))
    }
    ddo(i) {
        var t = new CommonAttributeData_1.CommonAttributeData,
            e = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeNameByOneSkillEffect(i);
        return t.AttrNameText = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? "", t.AttrBaseValue = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeDescriptionByOneSkillEffect(i), t
    }
    mdo() {
        this.Fmo.length = 0, this.Vmo.length = 0;
        var t = ModelManager_1.ModelManager.RoleModel.RoleSkillResponseData.GetSkillEffect().EffectDescList,
            e = void 0 !== t ? t.length : 0,
            s = ModelManager_1.ModelManager.RoleModel.RoleSkillResponseData.GetNextLevelSkillEffect()?.EffectDescList;
        for (let i = 0; i < e; i++) this.Fmo.push(this.ddo(t[i])), s && this.Vmo.push(this.ddo(s[i]));
        this.Gmo.RefreshByData(this.Fmo)
    }
    ShowLeftPanelByTabType(i) {
        1 === i ? this.odo() : this.Cdo()
    }
    odo(i = 0) {
        this.GetExtendToggle(4).SetToggleState(1), this.GetExtendToggle(5).SetToggleState(0), this.GetItem(7).SetUIActive(!0), this.GetScrollViewWithScrollbar(8).GetRootComponent().SetUIActive(!1), this.$mo(), this.Kmo(this.kmo, this.Omo), this.HFf(!0)
    }
    Cdo() {
        this.GetExtendToggle(4).SetToggleState(0), this.GetExtendToggle(5).SetToggleState(1), this.GetItem(7).SetUIActive(!1), this.GetScrollViewWithScrollbar(8).GetRootComponent().SetUIActive(!0), this.Jmo(), this.Kmo(this.kmo, this.Omo), this.HFf(!1)
    }
    Kmo(i, t) {
        2 === this.kmo ? t ? this.gdo() : this.$mo() : t ? this.fdo() : this.Jmo()
    }
    fdo() {
        this.GetItem(27).SetUIActive(!0)
    }
    Jmo() {
        this.GetItem(27).SetUIActive(!1)
    }
    gdo() {
        this.GetItem(20).SetUIActive(!0);
        for (const i of this.Gmo.GetScrollItemList()) i.SetNextLevelItem(!0)
    }
    $mo() {
        this.GetItem(20).SetUIActive(!1);
        for (const i of this.Gmo.GetScrollItemList()) i.SetNextLevelItem(!1)
    }
    Qmo(i) {
        i ? this.SPe.PlayOrReplaySequenceByName("ViewShow") : this.SPe.PlayOrReplaySequenceByName("ViewHide")
    }
    PlayItemSequence(i) {
        this.SPe.PlayOrReplaySequenceByName(i)
    }
    async PlayItemSequenceAsync(i) {
        await this.SPe.PlaySequenceAsync(i, new CustomPromise_1.CustomPromise)
    }
    RefreshRoleBackgroundMusicSwitchItem() {
        var i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.GWd.RoleId);
        void 0 === i || i.IsTrialRole() || !i.GetRoleConfig().EnableOperateSelfBgm ? this.GetItem(34).SetUIActive(!1) : (this.GetItem(34).SetUIActive(!0), this.RoleBackgroundMusicSwitchItem?.RefreshByRoleData(i))
    }
    OnHide() {
        this.Omo = !1, this.kmo = 1, this.ShowLeftPanelByTabType(this.kmo)
    }
    GetCurSkillTabShowType() {
        return this.kmo
    }
    VFf() {
        var i, t = this.GWd.SkillNodeId;
        ModelManager_1.ModelManager.RoleModel.IsSkillNodeHasBranch(t) ? (this.NFf = !0, i = this.GWd.RoleId, i = ModelManager_1.ModelManager.RoleModel.GetSkillNodeCurrentBranchId(i, t), t = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(i), i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name), t = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchActivatedDescKey(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(36), t, i)) : this.NFf = !1
    }
    HFf(i) {
        this.GetItem(35).SetUIActive(this.T4f && this.NFf && i)
    }
    SetSkillBranchEnable(i) {
        this.T4f = i
    }
}
exports.RoleSkillTreeInfoItem = RoleSkillTreeInfoItem;
//# sourceMappingURL=RoleSkillTreeInfoItem.js.map