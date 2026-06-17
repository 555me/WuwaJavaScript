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
    NumberSelectComponent_1 = require("../../Common/NumberSelect/NumberSelectComponent"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollView_1 = require("../../Util/ScrollView/GenericScrollView"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    RoleBackgroundMusicSwitchItem_1 = require("../Component/RoleBackgroundMusicSwitchItem"),
    CostMediumItemGrid_1 = require("../RoleBreach/CostMediumItemGrid"),
    RoleController_1 = require("../RoleController"),
    CommonAttributeData_1 = require("../View/ViewData/CommonAttributeData"),
    RoleSkillInputPanel_1 = require("./RoleSkillInputPanel"),
    RoleSkillTreeAttributeItem_1 = require("./RoleSkillTreeAttributeItem"),
    RoleSkillTreeInfoItemData_1 = require("./RoleSkillTreeInfoItemData");
class RoleSkillTreeInfoItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.GWd = new RoleSkillTreeInfoItemData_1.RoleSkillTreeInfoItemData, this.Bmo =
            void 0, this.bmo = void 0, this.wmo = 0, this.B9l = 0, this.G9l = 0, this.ESo = void 0, this.O9l =
            void 0, this.egm = void 0, this.Gmo = void 0, this.lqe = void 0, this.p9t = void 0, this.jH0 = !1,
            this.Nmo = void 0, this.RoleBackgroundMusicSwitchItem = void 0, this.vmo = !1, this.Omo = !1, this
            .kmo = 1, this.Fmo = [], this.Vmo = [], this.SPe = void 0, this.Ty0 = void 0, this
            .OnBackBtnCallBack = void 0, this.Dcl = 0, this.Rif = void 0, this.cIp = 0, this.g9f = !1, this
            .O$f = !1, this.yzi = void 0, this.cBC = void 0, this.LZc = void 0, this.iki = 0, this.dIp = 0, this
            .mIp = 0, this.gIp = 0, this.SY0 = 0, this.MY0 = -1, this.EY0 = void 0, this
            .OnCommonItemCountAnyChange = () => {
                this.jH0 || this.Refresh()
            }, this.OnSkillTreeNodeLevelUp = () => {
                this.jH0 = !1, this.Refresh()
            }, this.pFe = () => {
                this.OnBackBtnCallBack?.()
            }, this.Wmo = t => {
                this.Omo = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnRoleSkillInputPanelVisible, this.Omo), t ? (this.kmo = 2, this
                    .ShowLeftPanelByTabType(this.kmo)) : this.Kmo(this.kmo, t), this.Qmo(t)
            }, this.Pcl = t => {
                1 === this.Dcl ? ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc = t : ModelManager_1
                    .ModelManager.RoleModel.IsShowSkillResume = t, this.Update(this.GWd)
            }, this.Xmo = () => {
                this.Omo = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnRoleSkillInputPanelVisible, this.Omo), this.GetExtendToggle(19)
                    .SetToggleState(0), this.$mo(), this.Qmo(!1)
            }, this.Ymo = () => {
                this.Omo = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnRoleSkillInputPanelVisible, this.Omo), this.GetExtendToggle(19)
                    .SetToggleState(0), this.Jmo(), this.Qmo(!1)
            }, this.zmo = () => {
                this.kmo = 1, this.ShowLeftPanelByTabType(this.kmo)
            }, this.Zmo = () => {
                this.kmo = 2, this.ShowLeftPanelByTabType(this.kmo)
            }, this.edo = () => {
                var t = this.bmo?.NodeType;
                (2 === t || 1 === t) && this.iki > this.mIp + 1 ? this.fIp() : this.CIp()
            }, this.tdo = () => {
                var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(172);
                const i = this.GWd.RoleId;
                t.FunctionMap.set(2, () => {
                        UiManager_1.UiManager.CloseView("RoleSkillTreeInfoView"), UiManager_1.UiManager
                            .NormalResetToView("RoleRootView"), EventSystem_1.EventSystem.Emit(EventDefine_1
                                .EEventName.SelectRoleTabOutside, "RoleAttributeTabView", i)
                    }), t.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(t)
            }, this.ido = () => {
                var t = new CostMediumItemGrid_1.CostMediumItemGrid;
                return t.BindOnExtendToggleClicked(t => {
                    t = t.Data;
                    ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(t.ItemId),
                        ModelManager_1.ModelManager.ComposeModel.ComposeSelectItem = t, ModelManager_1
                        .ModelManager.ComposeModel.ComposeSkipSourceView = "RoleSkillTreeInfoView",
                        ModelManager_1.ModelManager.InventoryModel.SetItemNeedCount(t.Count - t
                            .SelectedCount)
                }), t.BindOnCanExecuteChange(() => !1), t
            }, this.OWe = (t, i, e) => {
                var i = new RoleSkillTreeAttributeItem_1.RoleSkillTreeAttributeItem(i),
                    s = this.Fmo[e],
                    h = e < this.Vmo.length ? this.Vmo[e] : void 0;
                return i.Refresh(s, h), i.SetNextLevelItem(this.Omo), {
                    Key: e,
                    Value: i
                }
            }, this.pIp = t => {
                this.iki = t, this.vIp(), this.yIp(), this.SIp(), this.MIp(), this.EIp(), LguiUtil_1.LguiUtil
                    .SetLocalTextNew(this.GetText(41), "QuickUpgrade_TargetLevel", [t])
            }, this.dBC = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 95, "ClickBranchDetailBtn"), this.cBC &&
                    (this.cBC.IsShowOrShowing ? this.cBC.Hide() : this.cBC.Show())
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
            [11, UE.UIScrollViewWithScrollbarComponent],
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
            [38, UE.UIItem],
            [39, UE.UIItem],
            [40, UE.UIItem],
            [41, UE.UIText],
            [42, UE.UIItem],
            [43, UE.UIItem],
            [44, UE.UIHorizontalLayout],
            [45, UE.UIItem],
            [46, UE.UIText],
            [47, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.zmo],
            [5, this.Zmo],
            [19, this.Wmo],
            [24, this.pFe],
            [25, this.Xmo],
            [26, this.tdo],
            [29, this.Ymo],
            [30, this.Pcl],
            [37, this.dBC]
        ]
    }
    async OnBeforeStartAsync() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.Ty0 =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(47)), this.Nmo =
            new RoleSkillInputPanel_1.RoleSkillInputPanel;
        var t = this.GetItem(28)
            .GetOwner(),
            i = (this.RoleBackgroundMusicSwitchItem = new RoleBackgroundMusicSwitchItem_1
                .RoleBackgroundMusicSwitchItem, this.GetItem(34)
                .GetOwner()),
            e = (this.cBC = new BranchDetailItem, this.GetItem(38));
        await Promise.all([this.Nmo.CreateThenShowByActorAsync(t), this.RoleBackgroundMusicSwitchItem
                .CreateThenShowByActorAsync(i), this.cBC.CreateByResourceIdAsync("UiItem_RoleTagDetail", e)
            ]), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(46), "QuickUpgrade_SupplyChest"), this.GetItem(
                39)
            .SetRaycastTarget(!1)
    }
    OnStart() {
        this.egm = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(11), this
                .ido), this.Gmo = new GenericScrollView_1.GenericScrollView(this.GetScrollViewWithScrollbar(8),
                this.OWe), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(21)), this.lqe
            .SetCurrencyItemList([ItemDefines_1.EItemId.Gold]), this.lqe.SetCurrencyItemVisible(!0), this.p9t =
            new ButtonItem_1.ButtonItem(this.GetItem(14)), this.p9t.SetFunction(this.edo), this.GetItem(20)
            .SetUIActive(!1), this.SetItemIcon(this.GetTexture(12), ItemDefines_1.EItemId.Gold), this.xcl();
        var t = this.OpenParam,
            t = (this.GWd = t, this.kmo = 1, ControllerHolder_1.ControllerHolder.TermExplanationController
                .RegisterTextHyperlink(this.GetText(10), 1, 4, 2), this.GetItem(42));
        t && (this.LZc = new NumberSelectComponent_1.NumberSelectComponent(t), this.LZc.EnableUseCustomMinValue(
                !0), this.LZc.SetMaxBtnShowState(!1), this.GetItem(40)
            ?.SetUIActive(!1))
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(10))
    }
    xcl() {
        var t;
        this.Dcl = ModelManager_1.ModelManager.RoleModel.GetRoleSkillDescType(), 1 === this.Dcl ? (t =
            ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc ? 1 : 0, this.GetExtendToggle(30)
            .SetToggleState(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(33),
                "MultiplayerSkillDescription_text")) : (t = ModelManager_1.ModelManager.RoleModel
            .IsShowSkillResume ? 1 : 0, this.GetExtendToggle(30)
            .SetToggleState(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(33),
                "SkillBriefDescription_text"))
    }
    CIp() {
        var t = this.Bmo.GetSkillNodeLevel(this.bmo),
            t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId, t +
                1);
        if (t)
            for (var [i, e] of t)
                if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i) < e) return i = {
                    SelectedItemList: this.Rgm(),
                    BeforeCompose: () => {
                        this.jH0 = !0
                    },
                    ClickConfirm: () => {
                        this.Pgm()
                    },
                    BelongView: "RoleSkillTreeInfoView"
                }, void UiManager_1.UiManager.OpenView("SynthesisTipsInfoView", i, (t, i) => {
                    t && void 0 !== this.yzi && this.yzi.AddChildViewById(i)
                });
        this.Pgm()
    }
    fIp() {
        const i = this.iki;
        var t, e, s, h = new Map;
        for (let t = this.mIp + 1; t <= i; t++) {
            var r = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId,
                t);
            if (r)
                for (var [a, o] of r) {
                    var n = h.get(a) ?? 0;
                    h.set(a, n + o)
                }
        }
        for ([t, e] of h)
            if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t) < e) return s = {
                SelectedItemList: this.Rgm(),
                BeforeCompose: () => {
                    this.jH0 = !0
                },
                ClickConfirm: () => {
                    this.IIp(i)
                },
                BelongView: "RoleSkillTreeInfoView"
            }, void UiManager_1.UiManager.OpenView("SynthesisTipsInfoView", s, (t, i) => {
                t && void 0 !== this.yzi && this.yzi.AddChildViewById(i)
            });
        this.IIp(i)
    }
    Pgm() {
        this.jH0 = !0;
        var t = this.bmo.NodeType;
        1 === t || 2 === t ? RoleController_1.RoleController.SendPbUpLevelSkillRequest(this.GWd.RoleId, this.GWd
            .SkillNodeId) : RoleController_1.RoleController.SendRoleActivateSkillRequest(this.GWd.RoleId,
            this.GWd.SkillNodeId)
    }
    IIp(t) {
        this.jH0 = !0, RoleController_1.RoleController.SendRoleSkillQuickLevelUpRequest(this.GWd.RoleId, this
            .GWd.SkillNodeId, t)
    }
    Rgm() {
        return this.VGp(this.Rif ?? [])
    }
    Update(t) {
        this.jH0 = !1, this.GWd = t, this.bmo = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(
                this.GWd.SkillNodeId), this.wmo = this.bmo.SkillId, this.B9l = ModelManager_1.ModelManager
            .RoleModel.GetUpgradeSkillIdIfUpgraded(this.wmo, this.GWd.RoleId), this.G9l = 0 < this.B9l ? this
            .B9l : this.wmo, this.ESo = 0 < this.wmo ? ConfigManager_1.ConfigManager.RoleSkillConfig
            .GetSkillConfigById(this.wmo) : void 0, this.O9l = 0 < this.G9l ? ConfigManager_1.ConfigManager
            .RoleSkillConfig.GetSkillConfigById(this.G9l) : void 0;
        let i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.GWd.RoleId);
        i = i || ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.GWd.RoleId), this.Bmo = i
            .GetSkillData(), this.Nmo?.Refresh(i.GetRoleId(), i.IsTrialRole(), !0), this.Refresh(), i
            .IsTrialRole() && this.rdo(), this.C9f()
    }
    Refresh() {
        switch (ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(this.GWd.SkillNodeId)
            .NodeType) {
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
        this.GetItem(22)
            .SetUIActive(!1), this.GetItem(17)
            .SetUIActive(!1), this.GetItem(15)
            .SetUIActive(!1), this.p9t.SetActive(!1), this.GetExtendToggle(19)
            .RootUIComp.SetUIActive(!1), this.lqe.SetCurrencyItemVisible(!1)
    }
    ndo() {
        this.vmo = !0, this.kmo = 1, this.GetText(3)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetExtendToggle(19)
            .RootUIComp.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                "SkillType_AttributeNode_TypeName");
        var t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(this.GWd.SkillNodeId);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.PropertyNodeTitle), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(10), t.PropertyNodeDescribe, ...t.PropertyNodeParam), this.GetText(10)
            .bBestFit = !1, this.ldo(), this._do()
    }
    sdo() {
        this.vmo = !1, this.kmo = 1, this.GetText(3)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetExtendToggle(19)
            .RootUIComp.SetUIActive(!1), this.Jlo(), this.ldo(), this._do()
    }
    hdo() {
        this.vmo = !1, this.udo(), this._do()
    }
    ado() {
        this.vmo = !1, this.udo(), this._do()
    }
    udo() {
        this.GetText(3)
            .SetUIActive(!0), this.GetItem(6)
            .SetUIActive(!0);
        var t = ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(this.GWd.RoleId, this.GWd
                .SkillNodeId),
            i = this.ESo.MaxSkillLevel;
        this.mIp = t, this.gIp = i, LguiUtil_1.LguiUtil.SetLocalText(this.GetText(3), "RoleResonanceLevel", t),
            this.Jlo(), this.cdo(), this.EIp()
    }
    Jlo() {
        var t, i;
        this.O9l && (t = this.O9l, (i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTypeNameLocalText(
                t.SkillType)) && this.GetText(2)
            .SetText(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.SkillName), i = this
            .GetText(10), 1 === this.Dcl ? ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc ?
            LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.MultiSkillDescribe, ...t.MultiSkillDetailNum) :
            LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.SkillDescribe, ...t.SkillDetailNum) : ModelManager_1
            .ModelManager.RoleModel.IsShowSkillResume ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, t
                .SkillResume, ...t.SkillResumeNum) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.SkillDescribe,
                ...t.SkillDetailNum), i.bBestFit = !1)
    }
    _do() {
        let t = void 0;
        t = this.O9l ? this.O9l.Icon : this.bmo.PropertyNodeIcon;
        var i = this.GetTexture(1),
            e = this.GetSprite(0);
        this.vmo ? (i.SetUIActive(!0), e.SetUIActive(!1), this.SetTextureByPath(t, i)) : (i.SetUIActive(!1), e
            .SetUIActive(!0), this.SetSpriteByPath(t, e, !1))
    }
    Pke(i = 1) {
        i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId, i);
        if (i && 0 !== i.size) {
            this.GetItem(22)
                .SetUIActive(!0), this.GetItem(23)
                .SetUIActive(!0);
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
            })), this.cIp = r.length, 0 < t && this.Rif.push({
                ItemId: ItemDefines_1.EItemId.Gold,
                IncId: 0,
                Count: t,
                SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(
                    ItemDefines_1.EItemId.Gold)
            });
            var i = this.GetText(13),
                a = (i.SetText(t.toString()), ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(
                    ItemDefines_1.EItemId.Gold));
            i.SetChangeColor(a < t, i.changeColor), this.egm.RefreshByData(this.VGp(r))
        } else this.GetItem(22)
            .SetUIActive(!1), this.GetItem(23)
            .SetUIActive(!1)
    }
    VGp(t) {
        return t.sort((t, i) => {
            var e = t.SelectedCount >= t.Count ? 1 : 0,
                s = i.SelectedCount >= i.Count ? 1 : 0;
            return e != s ? e - s : (e = ConfigManager_1.ConfigManager.InventoryConfig
                .GetItemConfigData(t.ItemId)
                ?.QualityId ?? 0, (ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i
                        .ItemId)
                    ?.QualityId ?? 0) - e)
        })
    }
    wgm(t) {
        var i = this.Bmo.GetSkillNodeLevel(this.bmo),
            i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId, i +
                1);
        if (i)
            for (var [e, s] of i)
                if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) < s) return (e =
                        ModelManager_1.ModelManager.ComposePopupModel.CheckOpenResult(this.Rgm())) ? this
                    .p9t?.SetShowText("AutoSynthesis_MaterialReplenishBtn_Text") : this.p9t?.SetShowText(
                        "AutoSynthesis_MaterialMissingBtn_Text"), void this.p9t?.SetEnableClick(e);
        this.p9t?.SetLocalText(t), this.p9t?.SetEnableClick(!0)
    }
    ldo() {
        var t = this.Bmo.GetSkillTreeNodeState(this.bmo, this.GWd.RoleId);
        this.p9t.SetActive(2 === t), this.GetItem(22)
            .SetUIActive(2 === t), this.GetItem(23)
            .SetUIActive(2 === t), this.GetItem(17)
            .SetUIActive(1 === t), this.GetItem(15)
            .SetUIActive(3 === t), 3 === t ? LguiUtil_1.LguiUtil.SetLocalText(this.GetText(16), "Actived") : (
                this.Pke(), 2 === t ? this.wgm("RoleResonActive") : 1 === t && (t = this.Bmo
                    .GetUnlockConditionTextId(this.bmo), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18),
                        t)), t = this.Bmo.GetSkillTreeUnsatisfiedCondition(this.bmo), this.GetButton(26)
                .RootUIComp.SetUIActive(!(2 === t?.ConditionType))), this.GetItem(40)
            ?.SetUIActive(!1), this.iki = 0, this.mIp = 0, this.gIp = 0, this.SY0 = 0, this.MY0 = -1, this.EY0 =
            void 0, this.TIp(!1)
    }
    cdo() {
        var t, i = this.Bmo.GetSkillTreeNodeState(this.bmo, this.GWd.RoleId);
        this.p9t.SetActive(2 === i), this.GetItem(22)
            .SetUIActive(3 !== i), this.GetItem(23)
            .SetUIActive(3 !== i), this.GetItem(17)
            .SetUIActive(1 === i), this.GetItem(15)
            .SetUIActive(3 === i), this.GetExtendToggle(19)
            .RootUIComp.SetUIActive(!0), this.mdo(), 3 === i ? LguiUtil_1.LguiUtil.SetLocalText(this.GetText(
                16), "RoleAlreadyMax") : (t = this.Bmo.GetSkillNodeLevel(this.bmo), this.Pke(t + 1), 2 === i ?
                this.wgm("RoleLevelUp") : 1 === i && (t = this.Bmo.GetUnlockConditionTextId(this.bmo),
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), t)), t = this.Bmo
                .GetSkillTreeUnsatisfiedCondition(this.bmo), this.GetButton(26)
                .RootUIComp.SetUIActive(!(2 === t?.ConditionType))), this.RIp(i), this.SIp()
    }
    EIp() {
        var t, i = this.GetText(32),
            e = this.GetItem(43);
        i && (this.mIp >= this.gIp ? (LguiUtil_1.LguiUtil.SetLocalTextNew(i, "PrefabTextItem_3463157315_Text"),
            e?.SetUIActive(!0)) : this.dIp <= this.mIp ? (LguiUtil_1.LguiUtil.SetLocalTextNew(i,
            "PrefabTextItem_SkillNext_Text"), e?.SetUIActive(!1)) : (t = 0 < this.iki ? this.iki : this
            .mIp + 1, LguiUtil_1.LguiUtil.SetLocalTextNew(i, "Text_LevelText_Text", [t]), e
            ?.SetUIActive(t >= this.gIp)))
    }
    RIp(t) {
        var i, e, s, h, r, a, o = this.GetItem(40);
        o && (1 === t || 3 === t ? (o.SetUIActive(!1), this.SY0 = 0, this.MY0 = -1, this.EY0 = void 0) : (this
            .LIp(), t = this.dIp > this.mIp, o.SetUIActive(!0), o = t ? this.mIp + 1 : this.mIp, i = t ?
            this.dIp : this.mIp + 1, e = this.IY0(), s = t && this.SY0 === this.GWd.SkillNodeId && this
            .MY0 === this.mIp && this.TY0(this.EY0, e), h = this.iki, r = {
                MaxNumber: i,
                ValueChangeFunction: this.pIp
            }, a = t && o !== i ? o : o - 1, this.LZc?.Init(r), this.LZc?.SetMinValue(a), this.LZc
            ?.Refresh(i), t ? (this.LZc?.SetMinTextShowState(!(r = o === i)), a = "number" ==
                typeof h && !isNaN(h), t = s && a ? Math.min(Math.max(h, o), i) : o, this.iki = t, this
                .LZc?.ChangeValue(t, !1), r && (this.LZc?.SelectMax(), this.LZc
                    ?.SetSliderAndButtonInteractive(!1)), this.vIp()) : (this.LZc?.SetMinTextShowState(!
                    1), this.LZc?.SelectMax(), this.LZc?.SetSliderAndButtonInteractive(!1), this.iki =
                o), this.EIp(), this.SY0 = this.GWd.SkillNodeId, this.MY0 = this.mIp, this.EY0 = e))
    }
    IY0() {
        var i = new Set;
        for (let t = this.mIp + 1; t <= this.gIp; t++) {
            var e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId,
                t);
            if (e)
                for (var [s] of e) i.add(s)
        }
        var t = new Map;
        for (const h of i) t.set(h, ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(h));
        return t
    }
    TY0(t, i) {
        if (!t || !i) return !1;
        if (t.size !== i.size) return !1;
        for (var [e, s] of t)
            if (i.get(e) !== s) return !1;
        return !0
    }
    LIp() {
        var i = this.gIp;
        let e = this.mIp;
        for (let t = this.mIp + 1; t <= i; t++) {
            if (!this.bIp(t)) break;
            e = t
        }
        this.dIp = e
    }
    wIp(t) {
        var i = this.bmo.SkillId;
        if (!i || 0 === i) return !1;
        i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(i);
        if (!i) return !1;
        i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillLevelConfigByGroupIdAndLevel(i
            .SkillLevelGroupId, t);
        if (!i) return !1;
        t = i.Condition;
        if (t && 0 < t && !ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(t
            .toString(), void 0, !0, this.GWd.RoleId)) return !1;
        return !0
    }
    bIp(i) {
        if (!this.wIp(i)) return !1;
        var e = new Map;
        for (let t = this.mIp + 1; t <= i; t++) {
            var s = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId,
                t);
            if (s)
                for (var [h, r] of s) {
                    var a = e.get(h) ?? 0;
                    e.set(h, a + r)
                }
        }
        var t, o, n = [];
        for ([t, o] of e) {
            var l = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t),
                l = {
                    ItemId: t,
                    IncId: 0,
                    Count: o,
                    SelectedCount: l
                };
            n.push(l)
        }
        n.sort((t, i) => {
            return (ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.ItemId)
                ?.QualityId ?? 0) - (ConfigManager_1.ConfigManager.InventoryConfig
                .GetItemConfigData(i.ItemId)
                ?.QualityId ?? 0)
        });
        for (const _ of ModelManager_1.ModelManager.ComposePopupModel.CheckComposeResult(n, !0, !1)
                .GridDataList)
            if (3 === _.State) return !1;
        return !0
    }
    vIp() {
        var i = new Map;
        for (let t = this.mIp + 1; t <= this.iki; t++) {
            var e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId,
                t);
            if (e)
                for (var [s, h] of e) {
                    var r = i.get(s) ?? 0;
                    i.set(s, r + h)
                }
        }
        if (0 === i.size) this.GetItem(22)
            .SetUIActive(!1), this.GetItem(23)
            .SetUIActive(!1);
        else {
            this.GetItem(22)
                .SetUIActive(!0), this.GetItem(23)
                .SetUIActive(!0);
            var a, o, n, l = [];
            let t = 0;
            for ([a, o] of i) a === ItemDefines_1.EItemId.Gold ? t = o : (n = {
                ItemId: a,
                IncId: 0,
                Count: o,
                SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(a)
            }, l.push(n));
            this.Rif = l.map(t => ({
                ...t
            })), this.cIp = l.length, 0 < t && this.Rif.push({
                ItemId: ItemDefines_1.EItemId.Gold,
                IncId: 0,
                Count: t,
                SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(
                    ItemDefines_1.EItemId.Gold)
            });
            var _ = this.GetText(13),
                v = (_.SetText(t.toString()), ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(
                    ItemDefines_1.EItemId.Gold));
            _.SetChangeColor(v < t, _.changeColor), this.egm.RefreshByData(this.VGp(l))
        }
    }
    yIp() {
        var t, i, e, s = new Map;
        for (let t = this.mIp + 1; t <= this.iki; t++) {
            var h = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd.SkillNodeId,
                t);
            if (h)
                for (var [r, a] of h) {
                    var o = s.get(r) ?? 0;
                    s.set(r, o + a)
                }
        }
        for ([t, i] of s)
            if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t) < i) return e = this.Rgm(),
                (e = ModelManager_1.ModelManager.ComposePopupModel.CheckOpenResult(e)) ? this.p9t
                ?.SetShowText("AutoSynthesis_MaterialReplenishBtn_Text") : this.p9t?.SetShowText(
                    "AutoSynthesis_MaterialMissingBtn_Text"), void this.p9t?.SetEnableClick(e);
        this.p9t?.SetLocalText("RoleLevelUp"), this.p9t?.SetEnableClick(!0)
    }
    SIp() {
        if (this.GetItem(39)) {
            var i = new Map;
            for (let t = this.mIp + 1; t <= this.iki; t++) {
                var e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(this.GWd
                    .SkillNodeId, t);
                if (e)
                    for (var [s, h] of e) i.set(s, (i.get(s) ?? 0) + h)
            }
            var t, r, a = [];
            for ([t, r] of i) {
                var o = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t);
                a.push({
                    ItemId: t,
                    IncId: 0,
                    Count: r,
                    SelectedCount: Math.min(o, r)
                })
            }
            var n = 0 < a.length && ModelManager_1.ModelManager.ComposePopupModel.IsComposeGiftShouldShow(a);
            this.TIp(n)
        }
    }
    TIp(i) {
        var e = this.GetItem(39);
        if (e) {
            var s = e.IsUIActiveSelf(),
                h = (e.SetUIActive(i), this.GetScrollViewWithScrollbar(11)),
                r = this.GetItem(45),
                a = this.GetHorizontalLayout(44);
            let t = 0;
            t = i ? this.GetItem(22)
                .GetWidth() - e.GetWidth() : this.GetItem(22)
                .GetWidth();
            var e = a.GetSpacing(),
                a = a.GetPadding()
                .Left + a.GetPadding()
                .Right,
                o = r.D_GetRelativeTransform()
                .GetScale3D()
                .X,
                r = (r.GetWidth() * o + e) * this.cIp - e + a;
            r < t && (t = r), h?.RootUIComp.SetWidth(t), this.Ty0?.StopCurrentSequence(), i && (s === i ? this
                .Ty0?.PlayLevelSequenceByName("BoxStart", !1, void 0, !0) : this.Ty0
                ?.PlayLevelSequenceByName("BoxStart"))
        }
    }
    MIp() {
        this.Fmo.length = 0, this.Vmo.length = 0;
        var i = this.PIp(this.mIp)
            ?.EffectDescList ?? [],
            e = this.PIp(this.iki)
            ?.EffectDescList ?? [],
            s = i.length;
        for (let t = 0; t < s; t++) this.Fmo.push(this.ddo(i[t])), e[t] && this.Vmo.push(this.ddo(e[t]));
        this.Gmo.RefreshByData(this.Fmo)
    }
    PIp(t) {
        var i = this.bmo.SkillId;
        if (i && 0 !== i) return ModelManager_1.ModelManager.RoleModel.GetRoleSkillEffect(i, t)
    }
    ddo(t) {
        var i = new CommonAttributeData_1.CommonAttributeData,
            e = ModelManager_1.ModelManager.RoleModel.GetSkillAttributeNameByOneSkillEffect(t);
        return i.AttrNameText = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? "", i.AttrBaseValue =
            ModelManager_1.ModelManager.RoleModel.GetSkillAttributeDescriptionByOneSkillEffect(t), i
    }
    mdo() {
        this.Fmo.length = 0, this.Vmo.length = 0;
        var i = ModelManager_1.ModelManager.RoleModel.RoleSkillResponseData.GetSkillEffect()
            .EffectDescList,
            e = void 0 !== i ? i.length : 0,
            s = ModelManager_1.ModelManager.RoleModel.RoleSkillResponseData.GetNextLevelSkillEffect()
            ?.EffectDescList;
        for (let t = 0; t < e; t++) this.Fmo.push(this.ddo(i[t])), s && this.Vmo.push(this.ddo(s[t]));
        this.Gmo.RefreshByData(this.Fmo)
    }
    ShowLeftPanelByTabType(t) {
        1 === t ? this.odo() : this.Cdo()
    }
    odo(t = 0) {
        this.GetExtendToggle(4)
            .SetToggleState(1), this.GetExtendToggle(5)
            .SetToggleState(0), this.GetItem(7)
            .SetUIActive(!0), this.GetScrollViewWithScrollbar(8)
            .GetRootComponent()
            .SetUIActive(!1), this.$mo(), this.Kmo(this.kmo, this.Omo), this.p9f(!0)
    }
    Cdo() {
        this.GetExtendToggle(4)
            .SetToggleState(0), this.GetExtendToggle(5)
            .SetToggleState(1), this.GetItem(7)
            .SetUIActive(!1), this.GetScrollViewWithScrollbar(8)
            .GetRootComponent()
            .SetUIActive(!0), this.Jmo(), this.Kmo(this.kmo, this.Omo), this.p9f(!1)
    }
    Kmo(t, i) {
        2 === this.kmo ? i ? this.gdo() : this.$mo() : i ? this.fdo() : this.Jmo()
    }
    fdo() {
        this.GetItem(27)
            .SetUIActive(!0)
    }
    Jmo() {
        this.GetItem(27)
            .SetUIActive(!1)
    }
    gdo() {
        this.GetItem(20)
            .SetUIActive(!0);
        for (const t of this.Gmo.GetScrollItemList()) t.SetNextLevelItem(!0)
    }
    $mo() {
        this.GetItem(20)
            .SetUIActive(!1);
        for (const t of this.Gmo.GetScrollItemList()) t.SetNextLevelItem(!1)
    }
    Qmo(t) {
        this.SPe.StopCurrentSequence(), t ? this.SPe.PlayOrReplaySequenceByName("ViewShow") : this.SPe
            .PlayOrReplaySequenceByName("ViewHide")
    }
    PlayItemSequence(t) {
        this.SPe.PlayOrReplaySequenceByName(t)
    }
    async PlayItemSequenceAsync(t) {
        await this.SPe.PlaySequenceAsync(t, new CustomPromise_1.CustomPromise)
    }
    RefreshRoleBackgroundMusicSwitchItem() {
        var t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.GWd.RoleId);
        void 0 === t || t.IsTrialRole() || !t.GetRoleConfig()
            .EnableOperateSelfBgm ? this.GetItem(34)
            .SetUIActive(!1) : (this.GetItem(34)
                .SetUIActive(!0), this.RoleBackgroundMusicSwitchItem?.RefreshByRoleData(t))
    }
    OnHide() {
        this.Omo = !1, this.kmo = 1, this.ShowLeftPanelByTabType(this.kmo)
    }
    GetCurSkillTabShowType() {
        return this.kmo
    }
    C9f() {
        var t, i, e, s = this.GWd.SkillNodeId;
        ModelManager_1.ModelManager.RoleModel.IsSkillNodeHasBranch(s) ? (this.g9f = !0, e = this.GWd.RoleId, i =
            ModelManager_1.ModelManager.RoleModel.GetSkillNodeCurrentBranchId(e, s), i = ConfigManager_1
            .ConfigManager.RoleConfig.GetSkillBranchConfigById(i), i = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew(i.Name), t = ConfigManager_1.ConfigManager.RoleConfig
            .GetSkillBranchActivatedDescKey(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(36), t, i),
            i = 0 < ((t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(s))
                ?.SkillBranchDescList?.length ?? 0), this.GetButton(37)
            .RootUIComp.SetUIActive(i), i && (i = ModelManager_1.ModelManager.RoleModel
                .GetRoleCurrentBranchIndex(e), (e = t?.SkillBranchDescList?.[i]) ? this.cBC?.Refresh(e) :
                Log_1.Log.CheckError() && Log_1.Log.Error("Role", 95, "技能分支描述数量不匹配", ["RoleId", this.GWd
                    .RoleId
                ], ["SkillNodeId", s], ["BranchIndex", i]))) : this.g9f = !1
    }
    p9f(t) {
        this.GetItem(35)
            .SetUIActive(this.O$f && this.g9f && t)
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
