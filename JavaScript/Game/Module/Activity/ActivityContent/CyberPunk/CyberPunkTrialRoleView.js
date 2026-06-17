"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberPunkTrialRoleView = exports.CyberPunkTrialRolePanel = void 0;
const UE = require("ue"),
    RoleTrialInfoById_1 = require("../../../../../Core/Define/ConfigQuery/RoleTrialInfoById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    RoleController_1 = require("../../../RoleUi/RoleController"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityRoleTrialController_1 = require("../RoleTrial/ActivityRoleTrialController"),
    CyberPunkController_1 = require("./CyberPunkController");
class CyberPunkTrialRolePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.bOe = void 0, this.PWt = 0, this.wa0 = 0, this.ba0 = 0, this.rOe = () => {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = () => {
                var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.wa0);
                return !!e && 2 === e.GetRewardStateByRoleId(this.PWt)
            }, e
        }, this.oFe = e => {
            e === this.PWt && this._Oe()
        }, this.B5e = () => {
            var e = RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt);
            if (e) {
                var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.wa0),
                    i = (t && t.SetRoleTrialState(2), new Set),
                    t = ConfigManager_1.ConfigManager.CyberPunkConfig
                    ?.GetTrialRoleListByCyberPunkActivityId(this.ba0);
                if (t)
                    for (const o of t) {
                        var r = RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(o.Id);
                        r?.TrialRoleId && i.add(r.TrialRoleId)
                    }
                i.size <= 0 && i.add(e.TrialRoleId), RoleController_1.RoleController.OpenRoleMainView(1, e
                    .TrialRoleId, [...i])
            }
        }, this.PHp = () => {
            var e = RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt);
            !e || e.GachaId <= 0 || (ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(e
                    .GachaId) ? ControllerHolder_1.ControllerHolder.GachaController
                .CloseAndOpenGachaView("CyberPunkTrialRoleView", e.GachaId) : ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("ErrorCode_1400017_Text"))
        }, this.UHp = () => {
            var e;
            RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt) && ((e = new Protocol_1.Aki
                    .Protocol.xus)
                .Q6n = this.PWt, Net_1.Net.Call(19752, e, e => {
                    e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1
                        .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                        24138) : (e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(
                            this.wa0)) && (e.SetRewardStateByRoleId(this.PWt, 2), this._Oe(),
                            this.KGt(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .OnTrialRoleDataChanged, this.PWt), EventSystem_1.EventSystem
                            .Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this
                                .ba0)))
                }))
        }, this.AHp = () => {
            var e = RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt);
            if (e && e.InstanceId)
                if (RoleController_1.RoleController.IsInRoleTrial()) ControllerHolder_1.ControllerHolder
                    .GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit");
                else {
                    const t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.wa0);
                    t && t.SetRoleTrialState(3), ActivityRoleTrialController_1.ActivityRoleTrialController
                        .EnterRoleTrialDungeonDirectly(e.InstanceId, this.wa0, this.PWt)
                        .then(e => {
                            !e && t && t.SetRoleTrialState(1)
                        })
                }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.B5e],
            [2, this.PHp],
            [6, this.UHp],
            [8, this.AHp]
        ]
    }
    OnStart() {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this.rOe,
            this.GetItem(4)
            .GetOwner()), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTrialRoleDataChanged,
            this.oFe)
    }
    SetData(e, t, i) {
        this.PWt = e, this.wa0 = t, this.ba0 = i
    }
    RefreshPanel() {
        this.PWt <= 0 || (this.R5m(), this.KGt(), this._Oe())
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTrialRoleDataChanged, this.oFe)
    }
    R5m() {
        var e, t, i = RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt);
        i && ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i.RoleId) && ((e = this.GetItem(0)) && e
            .SetUIActive(!0), e = this.GetButton(2), t = ModelManager_1.ModelManager.FunctionModel.IsOpen(
                10009), e?.RootUIComp.SetUIActive(0 < i.GachaId && t))
    }
    KGt() {
        var e = RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt);
        if (e) {
            var t, i, r = [];
            for ([t, i] of e.RewardItem) r.push([{
                ItemId: t,
                IncId: 0
            }, i]);
            this.GetScrollViewWithScrollbar(3)
                ?.RootUIComp.SetUIActive(0 < r.length), this.bOe?.RefreshByData(r)
        }
    }
    _Oe() {
        var e, t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.wa0);
        t && (e = 2 === (t = t.GetRewardStateByRoleId(this.PWt)), t = 1 === t, this.GetItem(7)
            ?.SetUIActive(e), this.GetItem(5)
            ?.SetUIActive(!e && !t), this.GetButton(6)
            ?.RootUIComp.SetUIActive(t))
    }
}
exports.CyberPunkTrialRolePanel = CyberPunkTrialRolePanel;
class CyberPunkTrialRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.DHp = void 0, this.xHp = void 0, this.CNe = void 0, this
            .LOe = 0, this.I5t = () => {
                this.CloseMe()
            }, this.fFo = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(0)
            }, this.g3e = () => {
                CyberPunkController_1.CyberPunkController.CurrentActivityId === this.LOe && this.CloseMe()
            }, this.BHp = e => {
                e === this.LOe && (this.DHp?.RefreshPanel(), this.xHp?.RefreshPanel())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.SpineSkeletonAnimationComponent],
            [5, UE.SpineSkeletonAnimationComponent]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.DHp = new CyberPunkTrialRolePanel, this.xHp =
            new CyberPunkTrialRolePanel, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.DHp.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.xHp.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())])
    }
    OnStart() {
        this.lqe.SetCloseCallBack(this.I5t), this.lqe.SetHelpCallBack(this.fFo), this.lqe.SetHomeBtnShowState(!
            0), this.Fq(), this.Og(), this.mF0()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.BHp)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.BHp)
    }
    OnBeforeDestroy() {
        this.Wt0(0)
    }
    Wt0(e) {
        var t = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetTrialRoleListByCyberPunkActivityId(this.LOe);
        if (t)
            for (const r of t) {
                var i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(r.ActivityId);
                !i || 0 === e && i.IsRoleInstanceOn() || i.SetRoleTrialState(e)
            }
    }
    Fq() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks
            .Proto_EdgeRunnerActivity);
        e && 0 < e.length && (this.CNe = e[0], this.LOe = this.CNe.Id), this.CNe && (e = ConfigManager_1
                .ConfigManager.CyberPunkConfig.GetTrialRoleListByCyberPunkActivityId(this.LOe)) && 0 !== e
            .length && (0 < e.length && this.DHp?.SetData(e[0].Id, e[0].ActivityId, this.LOe), 1 < e.length) &&
            this.xHp?.SetData(e[1].Id, e[1].ActivityId, this.LOe)
    }
    Og() {
        this.Wt0(1), this.tEC(), this.DHp?.RefreshPanel(), this.xHp?.RefreshPanel()
    }
    tEC() {
        var e, t, i;
        this.CNe && ([e, t] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this.CNe),
            i = this.GetText(3)) && (i.SetUIActive(e), e) && i.SetText(t)
    }
    mF0() {
        var e = this.GetSpine(4),
            e = (e?.IsValid() && e.SetAnimation(0, "idle", !0), this.GetSpine(5));
        e?.IsValid() && e.SetAnimation(0, "idle", !0)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return !(e.length <= 0) && "BackToBattleViewBtn" === e[0] && (e = UE.LGUIBPLibrary
            .GetComponentInChildren(this.GetRootActor(), UE.TsUiHomeHelper_C.StaticClass(), !1)
            ?.GetOwner()) && (e = UE.LGUIBPLibrary.GetComponentInChildren(e, UE.UIButtonComponent
                .StaticClass(), !1)
            ?.GetRootComponent()) ? [e, e] : void 0
    }
}
exports.CyberPunkTrialRoleView = CyberPunkTrialRoleView;
//# sourceMappingURL=CyberPunkTrialRoleView.js.map
