"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivitySubViewNewPlayerSupportActivityV2 = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
GuideView_1 = require("../../../AdventureGuide/Views/GuideView");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
LguiUtil_1 = require("../../../Util/LguiUtil");
ActivityManager_1 = require("../../ActivityManager");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivityNewPlayerSupportActivityV2Controller_1 = require("./ActivityNewPlayerSupportActivityV2Controller");
NEW_PLAYER_SUPPORT_V2_MALE_SILHOUETTE_RESOURCE_ID = "T_PrivilegeRoleRoverMale";
NEW_PLAYER_SUPPORT_V2_FEMALE_SILHOUETTE_RESOURCE_ID = "T_PrivilegeRoleRoverFemale";
class ActivitySubViewNewPlayerSupportActivityV2 extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.CNe = void 0;
        this.Ftl = "";
        this.PWa = e =>
        {
            e === this.CNe?.Id && this.Saf()
        };
        this.r80 = e =>
        {
            10023005 === e && this.Saf()
        };
        this.Ath = () =>
        {
            var e;
            ActivityNewPlayerSupportActivityV2Controller_1.ActivityNewPlayerSupportActivityV2Controller.ReportEntranceClick(2);
            this.o80() ? (this.CNe?.MarkLivenessEntranceClicked(), (e = new GuideView_1.AdventureGuideViewOpenData).OpenTabViewName = "DailyActivityTabView"; e.SkipAdventureManualRequest = !0, UiManager_1.UiManager.OpenView("AdventureGuideView", e)) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("NewPlayer_Experience_002")
        };
        this.qwv = () =>
        {
            ActivityNewPlayerSupportActivityV2Controller_1.ActivityNewPlayerSupportActivityV2Controller.ReportEntranceClick(3);
            this.CNe?.MarkGiftPackEntranceClicked();
            this.UU_()?.OpenAdventureV2View()
        };
        this.Owv = () =>
        {
            ActivityNewPlayerSupportActivityV2Controller_1.ActivityNewPlayerSupportActivityV2Controller.ReportEntranceClick(4);
            this.CNe?.MarkWeekCardEntranceClicked(), ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopViewWithTabResolver(ActivityNewPlayerSupportActivityV2Controller_1.ActivityNewPlayerSupportActivityV2Controller.ResolveWeekCardShopJumpParam)
        };
        this.Fwv = () =>
        {
            ActivityNewPlayerSupportActivityV2Controller_1.ActivityNewPlayerSupportActivityV2Controller.ReportEntranceClick(5);
            this.CNe?.MarkGachaEntranceClicked();
            var e = this.CNe?.GetGachaOpenTabIdOrDefault();
            ControllerHolder_1.ControllerHolder.GachaController.OpenGachaView(e)
        };
        this.sm1 = () =>
        {
            this.UU_()?.OpenTrialRoleView()
        }
    }
    OnSetData()
    {
        this.CNe = this.ActivityBaseData
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UITexture], [10, UE.UITexture], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIItem]];
        this.BtnBindInfo = [[2;
this.Ath], [3;
this.qwv], [4;
this.Owv], [5;
this.Fwv], [6;
this.sm1]]
    }
    OnStart()
    {
        this.Ftl = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime");
        this.GetText(0)?.SetText(this.CNe?.GetTitle() ?? "");
        this.GetItem(13)?.SetUIActive(!1);
        this.Saf()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.PWa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.r80)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.PWa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.r80)
    }
    OnTimer(e)
    {
        this.tEC()
    }
    OnRefreshView()
    {
        this.Saf()
    }
    Saf()
    {
        this.tEC();
        this.JA0();
        this.n80();
        this.s80();
        this.eU0()
    }
    tEC()
    {
        var e, t;
        this.CNe && (e = this.GetText(1)) && ((t = this.CNe.GetDisplayRemainEndTime()) <= 0 || !this.CNe.CheckIfInShowTime() ? e.SetUIActive(!1) : (t = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(t; this.Ftl); e.SetUIActive(!0); e.SetText(t ?? "")))
    }
    UU_()
    {
        if (this.CNe?.Type) return ActivityManager_1.ActivityManager.GetActivityController(this.CNe.Type)
    }
    JA0()
    {
        var e = this.CNe?.CurUseTrialRoleData?.RealRoleId ?? 0;
        t = 0 < e;
        i = t && ModelManager_1.ModelManager.RoleModel.IsMainRole(e);
        e = t ? ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e) : void 0;
        r = this.CNe?.GetCurrentTrialRoleDisplayResourceIds();
        s = (this.tU0(t); this.iU0(r?.BgPathResourceId) ?? e?.Card ?? "");
        r = t ? this.iU0(r?.RolePathResourceId) ?? e?.FormationRoleCard ?? "" : this.rU0();
        this.UR1(t, i, s);
        this.Zke(t, r);
        this.a80(t, e)
    }
    a80(e, t)
    {
        var i = this.GetText(12);
        i && (i.SetGameRichText(!0); i.SetRichText(!0), e && t ? (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) ?? "", LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NewPlayer_Trial_002", e)) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NewPlayer_Trial_001"))
    }
    tU0(e)
    {
        this.GetItem(7)?.SetUIActive(e);
        this.GetItem(8)?.SetUIActive(e);
        this.GetItem(11)?.SetUIActive(!e)
    }
    UR1(e, t, i)
    {
        var r = this.GetTexture(9);
        r && (e = e && !t && 0 < i.length; r.SetUIActive(e), e) && this.SetTextureByPath(i, r)
    }
    Zke(e, t)
    {
        var i;
        r = this.GetTexture(10);
        r && (i = 0 < t.length; r.SetUIActive(i), i) && this.SetTextureByPath(t, r)
    }
    rU0()
    {
        var e = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? NEW_PLAYER_SUPPORT_V2_MALE_SILHOUETTE_RESOURCE_ID : NEW_PLAYER_SUPPORT_V2_FEMALE_SILHOUETTE_RESOURCE_ID;
        return this.iU0(e) ?? ""
    }
    iU0(e)
    {
        return e && !((e = e.trim()).length <= 0) && (e = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e)) && 0 < e.length ? e : void 0
    }
    eU0()
    {
        this.GetItem(13)?.SetUIActive(this.CNe?.GetTrialRoleEntranceRedDotState() ?? !1);
        this.liv(2; this.CNe?.GetLivenessEntranceRedDotState() ?? !1);
        this.liv(3; this.CNe?.GetGiftPackEntranceRedDotState() ?? !1);
        this.liv(4; this.CNe?.GetWeekCardEntranceRedDotState() ?? !1);
        this.liv(5; this.CNe?.GetGachaEntranceRedDotState() ?? !1)
    }
    n80()
    {
        var e = this.l80(5, 1);
        t = this.l80(5, 2);
        e?.SetUIActive(!0), t?.SetUIActive(!1)
    }
    s80()
    {
        var e = this.o80();
        t = this.l80(2, 1);
        i = this.l80(2, 2);
        r = this._80(2, 3);
        (t || i) && (t?.SetUIActive(e), i?.SetUIActive(!e)), r && (e ? LguiUtil_1.LguiUtil.SetLocalTextNew(r, "NewPlayer_Experience_004") : LguiUtil_1.LguiUtil.SetLocalTextNew(r, "NewPlayer_Experience_003"));
        this.u80(!e)
    }
    o80()
    {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10023005)
    }
    u80(e)
    {
        var t = this.GetButton(2);
        t?.SetSelfInteractive?.(!0), t?.SetEnable?.(!0), t?.SetLivenessLock?.(e), t?.RefreshLivenessLock?.(e), t?.SetShowLock?.(e)
    }
    c80(t)
    {
        t = this.GetButton(t)?.GetOwner();
        if (t?.IsValid())
        {
            let e = LguiUtil_1.LguiUtil.GetComponentsRegistry(t);
            if (e?.IsValid() || (t = LguiUtil_1.LguiUtil.GetChildActorByHierarchyIndex(t, 0), (e = t ? LguiUtil_1.LguiUtil.GetComponentsRegistry(t) : void 0)?.IsValid()) || (t = t ? LguiUtil_1.LguiUtil.GetChildActorByHierarchyIndex(t, 0) : void 0; e = t ? LguiUtil_1.LguiUtil.GetComponentsRegistry(t) : void 0), e?.IsValid()) return e
        }
    }
    l80(e, t)
    {
        e = this.c80(e);
        if (e && !(t >= e.Components.Num())) return e.Components.Get(t)?.GetComponentByClass(UE.UIItem.StaticClass())
    }
    _80(e, t)
    {
        e = this.c80(e);
        if (e && !(t >= e.Components.Num())) return e.Components.Get(t)?.GetComponentByClass(UE.UIText.StaticClass())
    }
    liv(e, t)
    {
        var i = this.l80(e, 4);
        i ? i.SetUIActive(t) : this.GetButton(e)?.SetRedDotVisible?.(t)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        return "TrialRoleBtn" === e[0] && (e = this.GetButton(6)?.RootUIComp) ? [e, e] : void 0
    }
}
exports.ActivitySubViewNewPlayerSupportActivityV2 = ActivitySubViewNewPlayerSupportActivityV2;
//# sourceMappingURL=ActivitySubViewNewPlayerSupportActivityV2.js.map
