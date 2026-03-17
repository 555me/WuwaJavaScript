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
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityRoleDescribeComponent_1 = require("../UniversalComponents/ActivityRoleDescribeComponent"),
    ActivitySmallItemGrid_1 = require("../UniversalComponents/ActivitySmallItemGrid"),
    ActivityDescriptionTypeB_1 = require("../UniversalComponents/Content/ActivityDescriptionTypeB"),
    ActivityRewardList_1 = require("../UniversalComponents/Content/ActivityRewardList"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    ActivityRoleTrialController_1 = require("./ActivityRoleTrialController");
class ActivitySubViewRoleTrial extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.LNe = void 0, this.DNe = void 0, this.j2e = void 0, this.UNe = void 0, this.ANe = void 0, this.tFe = void 0, this.CurrentRoleId = 0, this.iFe = void 0, this.oFe = i => {
            i === this.ActivityBaseData.Id && (i = this.ActivityBaseData.RoleIdList, this.tFe.RefreshByData(i, () => {
                this.rFe(this.CurrentRoleId), this.Ake(this.CurrentRoleId)
            }))
        }, this.W2e = () => {
            return new ActivitySmallItemGrid_1.ActivitySmallItemGrid
        }, this.nFe = () => {
            var i = new RoleItem(this.ActivityBaseData);
            return i.ToggleCallBack = this.pqe, i
        }, this.pqe = (i, t) => {
            var e = this.ActivityBaseData.RoleIdList.indexOf(this.CurrentRoleId);
            this.tFe.GetLayoutItemByIndex(e)?.SetToggleState(!1), this.Ake(i), this.sFe()
        }, this.X2e = () => {
            var i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(this.CurrentRoleId),
                i = i?.TrialRoleId ? i.TrialRoleId : 0,
                t = this.ActivityBaseData.RoleTrialIdList;
            RoleController_1.RoleController.OpenRoleMainView(1, i, t, void 0, () => {
                this.ActivityBaseData.SetRoleTrialState(2)
            })
        }, this.aFe = () => {
            ActivityRoleTrialController_1.ActivityRoleTrialController.RequestRoleInstanceReward(this.CurrentRoleId, this.ActivityBaseData.Id)
        }, this.hFe = () => {
            var i;
            RoleController_1.RoleController.IsInRoleTrial() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit") : void 0 !== (i = this.ActivityBaseData.GetInstanceIdByRoleId(this.CurrentRoleId)) && (this.ActivityBaseData.SetRoleTrialState(3), ActivityRoleTrialController_1.ActivityRoleTrialController.EnterRoleTrialDungeonDirectly(i, this.ActivityBaseData.Id, this.CurrentRoleId).then(i => {
                i || this.ActivityBaseData.SetRoleTrialState(1)
            }))
        }, this.j41 = () => {
            var i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(this.CurrentRoleId);
            ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(i.GachaId) ? ControllerHolder_1.ControllerHolder.GachaController.CloseAndOpenGachaView("CommonActivityView", i.GachaId) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("ErrorCode_1400017_Text")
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
            [22, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.X2e],
            [11, this.aFe],
            [19, this.j41]
        ]
    }
    OnSetData() {}
    async OnBeforeStartAsync() {
        var i = this.GetItem(3),
            i = (this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await this.LNe.CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(4)),
            i = (this.DNe = new ActivityDescriptionTypeB_1.ActivityDescriptionTypeB, await this.DNe.CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(7)),
            i = (this.UNe = new ActivityRewardList_1.ActivityRewardList, await this.UNe.CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(5)),
            i = (this.j2e = new ActivityRoleDescribeComponent_1.ActivityRoleDescribeComponent, await this.j2e.CreateThenShowByActorAsync(i.GetOwner()), this.GetItem(8));
        this.ANe = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(this.ActivityBaseData), await this.ANe.CreateThenShowByActorAsync(i.GetOwner()), this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.nFe), this.iFe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnStart() {
        var t = this.ActivityBaseData.LocalConfig,
            t = (this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this.ActivityBaseData.GetTitle()), this.LNe.SetSubTitleVisible(!StringUtils_1.StringUtils.IsEmpty(t?.DescTheme)), t?.DescTheme && this.LNe.SetSubTitleByTextId(t.DescTheme), this.FNe(), this.UNe.SetTitleByTextId("CollectActivity_reward"), this.UNe.InitGridLayout(this.W2e), this.ANe.FunctionButton.SetFunction(this.hFe), this.ActivityBaseData.RoleIdList);
        if (0 !== t.length) {
            let i = t[0];
            void 0 !== this.OpenParam ? i = this.OpenParam : this.ActivityBaseData.CurrentRoleId && t.includes(this.ActivityBaseData.CurrentRoleId) && (i = this.ActivityBaseData.CurrentRoleId);
            var e = this.GetScrollViewWithScrollbar(20),
                s = e.RootUIComp.GetWidth(),
                r = this.GetHorizontalLayout(2),
                h = this.GetItem(21),
                h = Math.min((h.GetWidth() + r.GetSpacing()) * t.length, s);
            e.RootUIComp.SetWidth(h), this.tFe.RefreshByData(t, () => {
                this.rFe(i)
            })
        }
    }
    OnBeforeShow() {}
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.oFe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.oFe)
    }
    OnBeforeHide() {
        this.ActivityBaseData.IsRoleInstanceOn() || this.ActivityBaseData.SetRoleTrialState(0)
    }
    OnBeforeDestroy() {
        this.ActivityBaseData.IsRoleInstanceOn() || (this.ActivityBaseData.SetRoleTrialState(0), this.lFe(0)), this.iFe?.Clear()
    }
    OnRefreshView() {
        this._Fe(), this.FNe(), this.ActivityBaseData.SetRoleTrialState(1), this.ActivityBaseData.CurrentRoleId !== this.CurrentRoleId ? this.rFe(this.ActivityBaseData.CurrentRoleId) : this.sFe()
    }
    _Fe() {
        var i = this.ActivityBaseData.IsUnLock();
        this.ANe.SetPanelConditionVisible(!i), this.ANe.FunctionButton.SetUiActive(i), i || this.ANe.SetPerformanceConditionLock(this.ActivityBaseData.ConditionGroupId, this.ActivityBaseData.Id)
    }
    OnTimer(i) {
        this.FNe()
    }
    FNe() {
        var [i, t] = this.GetTimeVisibleAndRemainTime();
        this.LNe.SetTimeTextVisible(i), i && this.LNe.SetTimeTextByText(t)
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
        var r = !StringUtils_1.StringUtils.IsEmpty(s);
        this.DNe.SetContentVisible(r), r && this.DNe.SetContentByTextId(s), this.j2e.Update(t.RoleId);
        const h = this.GetItem(22),
            n = this.GetSpine(1);
        r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t.RoleId);
        h.SetUIActive(!1);
        const o = e.SpineParam;
        this.SetSpineAssetByPath(e.FormationSpineAtlas, e.FormationSpineSkeletonData, n).then(() => {
            h.SetAnchorOffsetX(o[0]), h.SetAnchorOffsetY(o[1]), h.SetUIItemScale(new UE.Vector(o[2], o[2], o[2])), h.SetUIActive(!0), n.SetAnimation(0, "idle", !0)
        });
        var a = this.GetTexture(12),
            l = this.GetTexture(13),
            r = (e.RoleStand2 && (this.SetTextureShowUntilLoaded(e.RoleStand2, a), this.SetTextureShowUntilLoaded(e.RoleStand2, l)), this.h$a(e.UiConfigId), r && (a = r.PartyId, l = ConfigManager_1.ConfigManager.InfluenceConfig.GetInfluenceConfig(a), StringUtils_1.StringUtils.IsEmpty(l?.Logo) || (e = this.GetTexture(0), this.SetTextureByPath(l.Logo, e))), this.GetButton(19)),
            a = ModelManager_1.ModelManager.FunctionModel.IsOpen(10009);
        r?.RootUIComp.SetUIActive(0 < t.GachaId && a), this.jqe(i)
    }
    sFe() {
        "Switch" === this.iFe.GetCurrentSequence() ? this.iFe.ReplaySequenceByKey("Switch") : this.iFe.PlayLevelSequenceByName("Switch", !1)
    }
    h$a(i) {
        i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialUiConfigById(i);
        this.GetTexture(14).SetColor(UE.Color.FromHex(i?.Color1 ?? "")), this.GetTexture(15).SetColor(UE.Color.FromHex(i?.Color2 ?? "")), this.GetTexture(16).SetColor(UE.Color.FromHex(i?.Color3 ?? "")), this.GetTexture(17).SetColor(UE.Color.FromHex(i?.Color4 ?? "")), this.GetTexture(18).SetColor(UE.Color.FromHex(i?.Color5 ?? ""))
    }
    jqe(i) {
        var t = this.ActivityBaseData.GetRewardDataByRoleId(i),
            i = (this.UNe.SetItemLayoutVisible(void 0 !== t && 0 < t.length), this.ActivityBaseData.GetRewardStateByRoleId(i));
        t && 0 < t.length && this.UNe.RefreshItemLayout(t), this.GetItem(9).SetUIActive(2 === i), this.GetItem(10).SetUIActive(0 === i), this.GetButton(11).RootUIComp.SetUIActive(1 === i)
    }
    rFe(i) {
        i = this.ActivityBaseData.RoleIdList.indexOf(i);
        0 <= i && this.tFe.GetLayoutItemByIndex(i)?.SetToggleState(!0, !0)
    }
}
exports.ActivitySubViewRoleTrial = ActivitySubViewRoleTrial;
class RoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(i) {
        super(), this.RoleId = 0, this.Toggle = void 0, this.CanToggleExecuteChange = void 0, this.ToggleCallBack = void 0, this.CNe = void 0, this.uFe = () => !this.CanToggleExecuteChange || this.CanToggleExecuteChange(this.RoleId), this.cFe = () => {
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
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.cFe]
        ]
    }
    OnStart() {
        this.Toggle = this.GetExtendToggle(0), this.Toggle && (this.Toggle.CanExecuteChange.Unbind(), this.Toggle.CanExecuteChange.Bind(this.uFe))
    }
    Refresh(i) {
        this.RoleId = i;
        var i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialInfoConfigByRoleId(this.RoleId),
            t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i.TrialRoleId),
            i = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialRoleConfigByRoleId(i.RoleId);
        i.RoleIcon && (this.SetTextureShowUntilLoaded(i.RoleIcon, this.GetTexture(3)), this.SetTextureShowUntilLoaded(i.RoleIcon, this.GetTexture(5))), this.mFe(t.GetRoleConfig().QualityId), this.BNe()
    }
    mFe(i) {
        var t = this.GetSprite(1),
            i = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(i);
        t.SetColor(UE.Color.FromHex(i?.RoleTrialQualityColor ?? ""))
    }
    BNe() {
        var i = this.CNe.GetRewardStateByRoleId(this.RoleId);
        this.GetItem(4).SetUIActive(1 === i), this.GetItem(6).SetUIActive(2 === i)
    }
    SetToggleState(i, t = !1) {
        this.Toggle?.SetToggleState(i ? 1 : 0, t)
    }
}
//# sourceMappingURL=ActivitySubViewRoleTrial.js.map