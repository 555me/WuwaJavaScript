"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Collaborative34TrialRoleView = exports.Collaborative34TrialRolePanel = void 0;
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
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    RoleController_1 = require("../../../RoleUi/RoleController"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityRoleTrialController_1 = require("../RoleTrial/ActivityRoleTrialController"),
    Collaborative34Controller_1 = require("./Collaborative34Controller");
class Collaborative34TrialRolePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.K3p = void 0, this.Q3p = void 0, this.X3p = void 0, this.Y3p = void 0, this.bOe = void 0, this.PWt = 0, this.LOe = 0, this.rOe = () => {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = () => {
                var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe);
                return !!e && 2 === e.GetRewardStateByRoleId(this.PWt)
            }, e
        }, this.oFe = e => {
            e === this.PWt && this._Oe()
        }, this.B5e = () => {
            var e;
            RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt) && ((e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe)) && e.SetRoleTrialState(2), RoleController_1.RoleController.OpenRoleMainView(1, this.PWt, [this.PWt]))
        }, this.z3p = () => {
            var e = RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt);
            !e || e.GachaId <= 0 || (ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(e.GachaId) ? ControllerHolder_1.ControllerHolder.GachaController.CloseAndOpenGachaView("Collaborative34TrialRoleView", e.GachaId) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("ErrorCode_1400017_Text"))
        }, this.J3p = () => {
            var e;
            RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt) && ((e = new Protocol_1.Aki.Protocol.xus).Q6n = this.PWt, Net_1.Net.Call(19752, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24138) : (e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe)) && (e.SetRewardStateByRoleId(this.PWt, 2), this._Oe(), this.KGt(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.LOe)))
            }))
        }, this.Z3p = () => {
            var e = RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt);
            if (e && e.InstanceId)
                if (RoleController_1.RoleController.IsInRoleTrial()) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleDungeonsLimit");
                else {
                    const t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe);
                    t && t.SetRoleTrialState(3), ActivityRoleTrialController_1.ActivityRoleTrialController.EnterRoleTrialDungeonDirectly(e.InstanceId, this.LOe, this.PWt).then(e => {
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
            [2, this.z3p],
            [6, this.J3p],
            [8, this.Z3p]
        ]
    }
    async OnBeforeStartAsync() {
        this.K3p = new ButtonItem_1.ButtonItem, this.Q3p = new ButtonItem_1.ButtonItem, this.X3p = new ButtonItem_1.ButtonItem, this.Y3p = new ButtonItem_1.ButtonItem, await Promise.all([this.K3p.CreateThenShowByActorAsync(this.GetButton(1).RootUIComp.GetOwner()), this.Q3p.CreateThenShowByActorAsync(this.GetButton(2).RootUIComp.GetOwner()), this.X3p.CreateThenShowByActorAsync(this.GetButton(8).RootUIComp.GetOwner()), this.Y3p.CreateThenShowByActorAsync(this.GetButton(6).RootUIComp.GetOwner())])
    }
    OnStart() {
        this.X3p.SetFunction(this.Z3p), this.Y3p.SetFunction(this.J3p), this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this.rOe, this.GetItem(4).GetOwner()), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTrialRoleDataChanged, this.oFe)
    }
    SetData(e, t, i) {
        this.PWt = e, this.LOe = t
    }
    RefreshPanel() {
        this.PWt <= 0 || (this.R5m(), this.KGt(), this._Oe())
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTrialRoleDataChanged, this.oFe)
    }
    R5m() {
        var e, t, i = RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt);
        i && ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i.RoleId) && ((e = this.GetItem(0)) && e.SetUIActive(!0), e = this.GetButton(2), t = ModelManager_1.ModelManager.FunctionModel.IsOpen(10009), e?.RootUIComp.SetUIActive(0 < i.GachaId && t))
    }
    KGt() {
        var e = RoleTrialInfoById_1.configRoleTrialInfoById.GetConfig(this.PWt);
        if (e) {
            var t, i, r = [];
            for ([t, i] of e.RewardItem) r.push([{
                ItemId: t,
                IncId: 0
            }, i]);
            this.GetScrollViewWithScrollbar(3)?.RootUIComp.SetUIActive(0 < r.length), this.bOe?.RefreshByData(r)
        }
    }
    _Oe() {
        var e, t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.LOe);
        t && (e = 2 === (t = t.GetRewardStateByRoleId(this.PWt)), t = 1 === t, this.GetItem(7)?.SetUIActive(e), this.GetItem(5)?.SetUIActive(!e && !t), this.GetButton(6)?.RootUIComp.SetUIActive(t))
    }
}
exports.Collaborative34TrialRolePanel = Collaborative34TrialRolePanel;
class Collaborative34TrialRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.e4p = void 0, this.t4p = void 0, this.CNe = void 0, this.LOe = 0, this.I5t = () => {
            this.CloseMe()
        }, this.fFo = () => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(0)
        }, this.g3e = () => {
            Collaborative34Controller_1.Collaborative34Controller.CurrentActivityId === this.LOe && this.CloseMe()
        }, this.i4p = e => {
            e === this.LOe && (this.e4p?.RefreshPanel(), this.t4p?.RefreshPanel())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.e4p = new Collaborative34TrialRolePanel, this.t4p = new Collaborative34TrialRolePanel, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.e4p.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.t4p.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())])
    }
    OnStart() {
        this.lqe.SetCloseCallBack(this.I5t), this.lqe.SetHelpCallBack(this.fFo), this.lqe.SetTitleLocalText("Collaborative34TrialRoleTitle"), this.lqe.SetHomeBtnShowState(!0), this.Fq(), this.Og()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.i4p)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.i4p)
    }
    OnBeforeDestroy() {
        this.YWp(0)
    }
    YWp(e) {
        var t = ConfigManager_1.ConfigManager.Collaborative34Config?.GetTrialRoleListByCyberPunkActivityId(this.LOe);
        if (t)
            for (const r of t) {
                var i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(r.ActivityId);
                !i || 0 === e && i.IsRoleInstanceOn() || i.SetRoleTrialState(e)
            }
    }
    Fq() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_EdgeRunnerActivity);
        e && 0 < e.length && (this.CNe = e[0], this.LOe = this.CNe.Id), this.CNe && (e = ConfigManager_1.ConfigManager.Collaborative34Config.GetTrialRoleListByCyberPunkActivityId(this.LOe)) && 0 !== e.length && (0 < e.length && this.e4p?.SetData(e[0].Id, e[0].ActivityId, this.CNe), 1 < e.length) && this.t4p?.SetData(e[1].Id, e[1].ActivityId, this.CNe)
    }
    Og() {
        this.YWp(1), this.tEC(), this.e4p?.RefreshPanel(), this.t4p?.RefreshPanel()
    }
    tEC() {
        var e, t, i;
        this.CNe && ([e, t] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this.CNe), i = this.GetText(3)) && (i.SetUIActive(e), e) && i.SetText(t)
    }
}
exports.Collaborative34TrialRoleView = Collaborative34TrialRoleView;
//# sourceMappingURL=Collaborative34TrialRoleView.js.map