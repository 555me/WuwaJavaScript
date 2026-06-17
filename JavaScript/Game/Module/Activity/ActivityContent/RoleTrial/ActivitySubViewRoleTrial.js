"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivitySubViewRoleTrial = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    RoleController_1 = require("../../../RoleUi/RoleController"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityRoleDescribeComponent_1 = require("../UniversalComponents/ActivityRoleDescribeComponent"),
    ActivitySmallItemGrid_1 = require("../UniversalComponents/ActivitySmallItemGrid"),
    ActivityDescriptionTypeB_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeB"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    ActivityRoleTrialController_1 = require("./ActivityRoleTrialController"),
    ActivityRoleTrialDefine_1 = require("./ActivityRoleTrialDefine");
class ActivitySubViewRoleTrial extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.LNe = void 0, this.DNe = void 0, this.j2e =
            void 0, this.UNe = void 0, this.ANe = void 0, this.Urf = void 0, this.ScrollDefaultWidth = 0, this
            .Knp = [void 0, void 0], this.Qnp = [void 0, void 0], this.Xnp = [void 0, void 0], this.Ynp = [
                void 0, void 0
            ], this.IV0 = !1, this.CurrentRoleId = 0, this.iFe = void 0, this.oFe = t => {
                if (t === this.ActivityBaseData.Id) {
                    t = this.ActivityBaseData.RoleIdList;
                    this.LN0(t.length);
                    let i = this.CurrentRoleId;
                    const e = 0 < t.length && !t.includes(i);
                    e && (i = t[0]), this.Urf.RefreshByData(t, () => {
                        this.wN0(i, e), this.Ake(i), this.znp(), this.Jnp()
                    })
                }
            }, this.Jnp = () => {
                let i = !1,
                    t = !1;
                var e, s;
                this.Knp[0] && this.Knp[1] ? (i = 1 === this.Urf.IsItemFullyOutOfViewport(this.Knp[0],
                            ActivityRoleTrialDefine_1.SCROLL_TOLERANCE), t = 2 === this.Urf.IsItemInViewport(
                            this.Knp[1], ActivityRoleTrialDefine_1.SCROLL_TOLERANCE), this.Xnp[0].SetUIActive(
                        i), this.Xnp[1].SetUIActive(t)) : (this.Xnp[0]?.SetUIActive(!1), this.Xnp[1]
                        ?.SetUIActive(!1)), this.Qnp[0] && this.Qnp[1] ? (e = 1 === this.Urf
                        .IsItemFullyOutOfViewport(this.Qnp[0], ActivityRoleTrialDefine_1.SCROLL_TOLERANCE) && !
                        i, s = 2 === this.Urf.IsItemInViewport(this.Qnp[1], ActivityRoleTrialDefine_1
                            .SCROLL_TOLERANCE) && !t, this.Ynp[0].SetUIActive(e), this.Ynp[1].SetUIActive(s)) :
                    (this.Ynp[0]?.SetUIActive(!1), this.Ynp[1]?.SetUIActive(!1))
            }, this.W2e = () => {
                return new ActivitySmallItemGrid_1.ActivitySmallItemGrid
            }, this.nFe = () => {
                var i = new RoleItem(this.ActivityBaseData);
                return i.ToggleCallBack = this.pqe, i
            }, this.pqe = (i, t) => {
                var e = this.ActivityBaseData.RoleIdList.indexOf(this.CurrentRoleId);
                this.Urf.GetScrollItemByIndex(e)
                    ?.SetToggleState(!1), this.Ake(i), this.Znp(i), this.znp(), this.Jnp(), this.sFe()
            }, this.X2e = () => {
                var i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(
                        this.CurrentRoleId),
                    i = i?.TrialRoleId ? i.TrialRoleId : 0,
                    t = this.ActivityBaseData.RoleTrialIdList;
                RoleController_1.RoleController.OpenRoleMainView(1, i, t, void 0, () => {
                    this.ActivityBaseData.SetRoleTrialState(2)
                })
            }, this.aFe = () => {
                ActivityRoleTrialController_1.ActivityRoleTrialController.RequestRoleInstanceReward(this
                    .CurrentRoleId, this.ActivityBaseData.Id)
            }, this.hFe = () => {
                var i;
                RoleController_1.RoleController.IsInRoleTrial() ? ControllerHolder_1.ControllerHolder
                    .GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit") : void 0 !== (i = this
                        .ActivityBaseData.GetInstanceIdByRoleId(this.CurrentRoleId)) && (this.ActivityBaseData
                        .SetRoleTrialState(3), ActivityRoleTrialController_1.ActivityRoleTrialController
                        .EnterRoleTrialDungeonDirectly(i, this.ActivityBaseData.Id, this.CurrentRoleId)
                        .then(i => {
                            i || this.ActivityBaseData.SetRoleTrialState(1)
                        }))
            }, this.j41 = () => {
                var i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(
                    this.CurrentRoleId);
                ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(i.GachaId) ? ControllerHolder_1
                    .ControllerHolder.GachaController.CloseAndOpenGachaView("CommonActivityView", i.GachaId) :
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("ErrorCode_1400017_Text")
            }, this.esp = () => {
                this.Knp[0] && this.Urf.ScrollTo(this.Knp[0])
            }, this.tsp = () => {
                this.Knp[1] && this.Urf.ScrollToLeftByItem(this.Knp[1])
            }, this.isp = () => {
                this.Qnp[0] && this.Urf.ScrollTo(this.Qnp[0])
            }, this.rsp = () => {
                this.Qnp[1] && this.Urf.ScrollToLeftByItem(this.Qnp[1])
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.SpineSkeletonAnimationComponent],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UITexture],
            [13, UE.UITexture],
            [14, UE.UITexture],
            [15, UE.UITexture],
            [16, UE.UITexture],
            [17, UE.UITexture],
            [18, UE.UITexture],
            [19, UE.UIButtonComponent],
            [20, UE.UIScrollViewWithScrollbarComponent],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIButtonComponent],
            [24, UE.UIButtonComponent],
            [25, UE.UIButtonComponent],
            [26, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [6, this.X2e],
            [11, this.aFe],
            [19, this.j41],
            [23, this.esp],
            [24, this.tsp],
            [25, this.isp],
            [26, this.rsp]
        ]
    }
    OnSetData() {}
    async OnBeforeStartAsync() {
        var i = this.GetItem(3),
            i = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.LNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(4)),
            i = (this.DNe = new ActivityDescriptionTypeB_1.ActivityDescriptionTypeB, await this.DNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(7)),
            i = (this.UNe = new ActivityRewardList_1.ActivityRewardList, await this.UNe
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(5)),
            i = (this.j2e = new ActivityRoleDescribeComponent_1.ActivityRoleDescribeComponent, await this.j2e
                .CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(8)),
            i = (this.ANe = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.ActivityBaseData),
                await this.ANe.CreateThenShowByActorAsync(i.GetOwner()), this.GetScrollViewWithScrollbar(20));
        this.Urf = new GenericScrollViewNew_1.GenericScrollViewNew(i, this.nFe), this.ScrollDefaultWidth = i
            .RootUIComp.GetWidth(), this.Xnp = [this.GetButton(23)
                ?.RootUIComp, this.GetButton(24)
                ?.RootUIComp
            ], this.Ynp = [this.GetButton(25)
                ?.RootUIComp, this.GetButton(26)
                ?.RootUIComp
            ], this.iFe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnStart() {
        var t = this.ActivityBaseData.LocalConfig,
            t = (this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this
                    .ActivityBaseData.GetTitle()), this.LNe.SetSubTitleVisible(!StringUtils_1.StringUtils
                    .IsEmpty(t?.DescTheme)), t?.DescTheme && this.LNe.SetSubTitleByTextId(t.DescTheme), this
                .FNe(), this.UNe.SetTitleByTextId("CollectActivity_reward"), this.UNe.InitGridLayout(this.W2e),
                this.ANe.FunctionButton.SetFunction(this.hFe), this.ActivityBaseData.RoleIdList);
        if (0 !== t.length) {
            let i = t[0];
            void 0 !== this.OpenParam ? i = this.OpenParam : this.ActivityBaseData.CurrentRoleId && t.includes(
                    this.ActivityBaseData.CurrentRoleId) && (i = this.ActivityBaseData.CurrentRoleId), this
                .IV0 = this.ActivityBaseData.GetIsNewByRoleId(i), this.LN0(t.length), this.Urf.RefreshByData(t,
                    () => {
                        this.rFe(i), this.znp(), this.Jnp()
                    })
        }
    }
    LN0(i) {
        var t = this.GetScrollViewWithScrollbar(20),
            e = this.GetHorizontalLayout(2),
            s = this.GetItem(21),
            s = Math.min((s.GetWidth() + e.GetSpacing()) * i, this.ScrollDefaultWidth);
        t.RootUIComp.SetWidth(s)
    }
    OnBeforeShow() {
        if (this.Urf?.BindScrollValueChange(this.Jnp), !this.IV0) {
            var i = this.ActivityBaseData.RoleIdList;
            for (const e of i)
                if (this.ActivityBaseData.GetIsNewByRoleId(e)) {
                    var t = i.indexOf(e),
                        t = this.Urf.GetItemByIndex(t);
                    this.Urf?.ScrollTo(t), this.rFe(e);
                    break
                }
        }
        this.IV0 = !1
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.oFe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTrialRoleDataChanged, this.oFe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.oFe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTrialRoleDataChanged, this.oFe)
    }
    OnBeforeHide() {
        this.ActivityBaseData.IsRoleInstanceOn() || this.ActivityBaseData.SetRoleTrialState(0)
    }
    OnBeforeDestroy() {
        this.ActivityBaseData.IsRoleInstanceOn() || (this.ActivityBaseData.SetRoleTrialState(0), this.lFe(0)),
            this.iFe?.Clear()
    }
    OnRefreshView() {
        this._Fe(), this.FNe(), this.ActivityBaseData.SetRoleTrialState(1), this.ActivityBaseData
            .CurrentRoleId !== this.CurrentRoleId ? this.rFe(this.ActivityBaseData.CurrentRoleId) : this.sFe()
    }
    _Fe() {
        var i = this.ActivityBaseData.IsUnLock();
        this.ANe.SetPanelConditionVisible(!i), this.ANe.FunctionButton.SetUiActive(i), i || this.ANe
            .SetPerformanceConditionLock(this.ActivityBaseData.ConditionGroupId, this.ActivityBaseData.Id)
    }
    OnTimer(i) {
        this.FNe()
    }
    FNe() {
        var [i, t] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(i), i && this.LNe.SetTimeTextByText(t)
    }
    znp() {
        var t = [],
            e = [],
            s = this.ActivityBaseData.RoleIdList;
        for (let i = 0; i < s.length; i++) 1 === this.ActivityBaseData.GetRewardStateByRoleId(s[i]) && t.push(
            i), this.ActivityBaseData.GetIsNewByRoleId(s[i]) && e.push(i);
        this.Knp = 0 < t.length ? [this.Urf.GetItemByIndex(t[0]), this.Urf.GetItemByIndex(t[t.length - 1])] : [
            void 0, void 0
        ], this.Qnp = 0 < e.length ? [this.Urf.GetItemByIndex(e[0]), this.Urf.GetItemByIndex(e[e.length -
            1])] : [void 0, void 0]
    }
    Znp(i) {
        this.ActivityBaseData.GetIsNewByRoleId(i) && (this.ActivityBaseData.SaveRemindTime(i), i = this
            .ActivityBaseData.RoleIdList.indexOf(i), this.Urf.GetScrollItemByIndex(i)
            ?.MarkAsOld(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshCommonActivityRedDot, this.ActivityBaseData.Id))
    }
    lFe(i) {
        this.CurrentRoleId = i, this.ActivityBaseData.CurrentRoleId = i
    }
    Ake(i) {
        this.lFe(i);
        var t = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(i),
            e = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialRoleConfigByRoleId(t.RoleId);
        let s = e.Introduction;
        StringUtils_1.StringUtils.IsEmpty(s) && (s = this.ActivityBaseData.LocalConfig.Desc);
        var h = !StringUtils_1.StringUtils.IsEmpty(s);
        this.DNe.SetContentVisible(h), h && this.DNe.SetContentByTextId(s), this.j2e.Update(t.RoleId);
        const r = this.GetItem(22),
            o = this.GetSpine(1);
        h = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t.RoleId);
        r.SetUIActive(!1);
        const n = e.SpineParam;
        this.SetSpineAssetByPath(e.FormationSpineAtlas, e.FormationSpineSkeletonData, o)
            .then(() => {
                r.SetAnchorOffsetX(n[0]), r.SetAnchorOffsetY(n[1]), r.SetUIItemScale(new UE.Vector(n[2], n[
                    2], n[2])), r.SetUIActive(!0), o.SetAnimation(0, "idle", !0)
            });
        var l = this.GetTexture(12),
            a = this.GetTexture(13),
            h = (e.RoleStand2 && (this.SetTextureShowUntilLoaded(e.RoleStand2, l), this
                    .SetTextureShowUntilLoaded(e.RoleStand2, a)), this.h$a(e.UiConfigId), h && (l = h.PartyId,
                    a = ConfigManager_1.ConfigManager.InfluenceConfig.GetInfluenceConfig(l), StringUtils_1
                    .StringUtils.IsEmpty(a?.Logo) || (e = this.GetTexture(0), this.SetTextureByPath(a.Logo, e))
                    ), this.GetButton(19)),
            l = ModelManager_1.ModelManager.FunctionModel.IsOpen(10009);
        h?.RootUIComp.SetUIActive(0 < t.GachaId && l), this.jqe(i)
    }
    sFe() {
        "Switch" === this.iFe.GetCurrentSequence() ? this.iFe.ReplaySequenceByKey("Switch") : this.iFe
            .PlayLevelSequenceByName("Switch", !1)
    }
    h$a(i) {
        i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialUiConfigById(i);
        this.GetTexture(14)
            .SetColor(UE.Color.FromHex(i?.Color1 ?? "")), this.GetTexture(15)
            .SetColor(UE.Color.FromHex(i?.Color2 ?? "")), this.GetTexture(16)
            .SetColor(UE.Color.FromHex(i?.Color3 ?? "")), this.GetTexture(17)
            .SetColor(UE.Color.FromHex(i?.Color4 ?? "")), this.GetTexture(18)
            .SetColor(UE.Color.FromHex(i?.Color5 ?? ""))
    }
    jqe(i) {
        var t = this.ActivityBaseData.GetRewardDataByRoleId(i),
            i = (this.UNe.SetItemLayoutVisible(void 0 !== t && 0 < t.length), this.ActivityBaseData
                .GetRewardStateByRoleId(i));
        t && 0 < t.length && this.UNe.RefreshItemLayout(t), this.GetItem(9)
            .SetUIActive(2 === i), this.GetItem(10)
            .SetUIActive(0 === i), this.GetButton(11)
            .RootUIComp.SetUIActive(1 === i)
    }
    rFe(i) {
        i = this.ActivityBaseData.RoleIdList.indexOf(i);
        0 <= i && this.Urf.GetScrollItemByIndex(i)
            ?.SetToggleState(!0, !0)
    }
    wN0(i, t) {
        var e = this.ActivityBaseData.RoleIdList,
            s = e.indexOf(i);
        for (let i = 0; i < e.length; i++) {
            var h, r = this.Urf.GetScrollItemByIndex(i);
            r && (h = r.IsToggleChecked(), i === s ? h || r.SetToggleState(!0, t) : h && r.SetToggleState(!1))
        }
    }
}
exports.ActivitySubViewRoleTrial = ActivitySubViewRoleTrial;
class RoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(i) {
        super(), this.RoleId = 0, this.Toggle = void 0, this.CanToggleExecuteChange = void 0, this
            .ToggleCallBack = void 0, this.CNe = void 0, this.uFe = () => !this.CanToggleExecuteChange || this
            .CanToggleExecuteChange(this.RoleId), this.cFe = () => {
                this.ToggleCallBack && this.ToggleCallBack(this.RoleId, 1 === this.Toggle.GetToggleState())
            }, this.CNe = i
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.cFe]
        ]
    }
    OnStart() {
        this.Toggle = this.GetExtendToggle(0), this.Toggle && (this.Toggle.CanExecuteChange.Unbind(), this
            .Toggle.CanExecuteChange.Bind(this.uFe))
    }
    Refresh(i) {
        this.RoleId = i;
        var i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(this
                .RoleId),
            t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i.TrialRoleId),
            i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialRoleConfigByRoleId(i.RoleId);
        i.RoleIcon && (this.SetTextureShowUntilLoaded(i.RoleIcon, this.GetTexture(3)), this
            .SetTextureShowUntilLoaded(i.RoleIcon, this.GetTexture(5))), this.mFe(t.GetRoleConfig()
            .QualityId), this.osp()
    }
    mFe(i) {
        var t = this.GetSprite(1),
            i = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(i);
        t.SetColor(UE.Color.FromHex(i?.RoleTrialQualityColor ?? ""))
    }
    osp() {
        var i = this.CNe.GetRewardStateByRoleId(this.RoleId),
            t = (this.GetItem(4)
                .SetUIActive(1 === i), this.GetItem(6)
                .SetUIActive(2 === i), this.CNe.GetIsNewByRoleId(this.RoleId));
        this.GetItem(7)
            .SetUIActive(t && 0 === i)
    }
    SetToggleState(i, t = !1) {
        this.Toggle?.SetToggleState(i ? 1 : 0, t)
    }
    IsToggleChecked() {
        return 1 === this.Toggle?.GetToggleState()
    }
    MarkAsOld() {
        this.GetItem(7)
            .SetUIActive(!1)
    }
}
//# sourceMappingURL=ActivitySubViewRoleTrial.js.map
