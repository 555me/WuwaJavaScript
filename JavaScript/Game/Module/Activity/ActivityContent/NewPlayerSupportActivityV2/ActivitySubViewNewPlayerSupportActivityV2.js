"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivitySubViewNewPlayerSupportActivityV2 = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GuideView_1 = require("../../../AdventureGuide/Views/GuideView"),
    PayShopDefine_1 = require("../../../PayShop/PayShopDefine"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivityManager_1 = require("../../ActivityManager"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    NEW_PLAYER_SUPPORT_V2_MALE_SILHOUETTE_RESOURCE_ID = "T_PrivilegeRoleRoverMale",
    NEW_PLAYER_SUPPORT_V2_FEMALE_SILHOUETTE_RESOURCE_ID = "T_PrivilegeRoleRoverFemale";
class ActivitySubViewNewPlayerSupportActivityV2 extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.Ftl = "", this.PWa = e => {
            e === this.CNe?.Id && this.Saf()
        }, this.r80 = e => {
            10023005 === e && this.Saf()
        }, this.Ath = () => {
            var e;
            this.o80() ? (this.CNe?.MarkLivenessEntranceClicked(), (e = new GuideView_1
                        .AdventureGuideViewOpenData)
                    .OpenTabViewName = "DailyActivityTabView", e.SkipAdventureManualRequest = !0,
                    UiManager_1.UiManager.OpenView("AdventureGuideView", e)) : ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("NewPlayer_Experience_002")
        }, this.XA0 = () => {
            this.CNe?.MarkGiftPackEntranceClicked(), this.UU_()
                ?.OpenAdventureV2View()
        }, this.YA0 = () => {
            this.CNe?.MarkWeekCardEntranceClicked();
            var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(7)[0] ?? PayShopDefine_1
                .NEW_PLAYER_SHOP_WEEK_CARD_TAB_ID;
            ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopViewWithTab(7, e)
        }, this.zA0 = () => {
            this.CNe?.MarkGachaEntranceClicked();
            var e = this.CNe?.GetGachaOpenTabIdOrDefault();
            ControllerHolder_1.ControllerHolder.GachaController.OpenGachaView(e)
        }, this.sm1 = () => {
            this.UU_()
                ?.OpenTrialRoleView()
        }
    }
    OnSetData() {
        this.CNe = this.ActivityBaseData
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UITexture],
            [10, UE.UITexture],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.Ath],
            [3, this.XA0],
            [4, this.YA0],
            [5, this.zA0],
            [6, this.sm1]
        ]
    }
    OnStart() {
        this.Ftl = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"), this.GetText(0)
            ?.SetText(this.CNe?.GetTitle() ?? ""), this.GetItem(13)
            ?.SetUIActive(!1), this.Saf()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.r80)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.r80)
    }
    OnTimer(e) {
        this.tEC()
    }
    OnRefreshView() {
        this.Saf()
    }
    Saf() {
        this.tEC(), this.JA0(), this.n80(), this.s80(), this.eU0()
    }
    tEC() {
        var e, i;
        this.CNe && (e = this.GetText(1)) && ((i = this.CNe.GetDisplayRemainEndTime()) <= 0 || !this.CNe
            .CheckIfInShowTime() ? e.SetUIActive(!1) : (i = ModelManager_1.ModelManager.ActivityModel
                .GetRemainTimeText(i, this.Ftl), e.SetUIActive(!0), e.SetText(i ?? "")))
    }
    UU_() {
        if (this.CNe?.Type) return ActivityManager_1.ActivityManager.GetActivityController(this.CNe.Type)
    }
    JA0() {
        var e = this.CNe?.CurUseTrialRoleData?.RealRoleId ?? 0,
            i = 0 < e,
            t = i && ModelManager_1.ModelManager.RoleModel.IsMainRole(e),
            e = i ? ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e) : void 0,
            r = this.CNe?.GetCurrentTrialRoleDisplayResourceIds(),
            s = (this.tU0(i, t), this.iU0(r?.BgPathResourceId) ?? e?.Card ?? ""),
            r = i ? this.iU0(r?.RolePathResourceId) ?? e?.FormationRoleCard ?? "" : this.rU0();
        this.UR1(i, t, s), this.Zke(i, r), this.a80(i, e)
    }
    a80(e, i) {
        var t = this.GetText(12);
        t && (t.SetGameRichText(!0), t.SetRichText(!0), e && i ? (e = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew(i.Name) ?? "", LguiUtil_1.LguiUtil.SetLocalTextNew(t,
                "NewPlayer_Trial_002", e)) : LguiUtil_1.LguiUtil.SetLocalTextNew(t,
            "NewPlayer_Trial_001"))
    }
    tU0(e, i) {
        this.GetItem(7)
            ?.SetUIActive(e), this.GetItem(8)
            ?.SetUIActive(e), this.GetItem(11)
            ?.SetUIActive(i)
    }
    UR1(e, i, t) {
        var r = this.GetTexture(9);
        r && (e = e && !i && 0 < t.length, r.SetUIActive(e), e) && this.SetTextureByPath(t, r)
    }
    Zke(e, i) {
        var t, r = this.GetTexture(10);
        r && (t = 0 < i.length, r.SetUIActive(t), t) && this.SetTextureByPath(i, r)
    }
    rU0() {
        var e = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ?
            NEW_PLAYER_SUPPORT_V2_MALE_SILHOUETTE_RESOURCE_ID :
            NEW_PLAYER_SUPPORT_V2_FEMALE_SILHOUETTE_RESOURCE_ID;
        return this.iU0(e) ?? ""
    }
    iU0(e) {
        return e && !((e = e.trim())
                .length <= 0) && (e = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e)) && 0 <
            e.length ? e : void 0
    }
    eU0() {
        this.GetItem(13)
            ?.SetUIActive(this.CNe?.GetTrialRoleEntranceRedDotState() ?? !1), this.liv(2, this.CNe
                ?.GetLivenessEntranceRedDotState() ?? !1), this.liv(3, this.CNe
            ?.GetGiftPackEntranceRedDotState() ?? !1), this.liv(4, this.CNe?.GetWeekCardEntranceRedDotState() ??
                !1), this.liv(5, this.CNe?.GetGachaEntranceRedDotState() ?? !1)
    }
    n80() {
        var e = this.l80(5, 1),
            i = this.l80(5, 2);
        e?.SetUIActive(!0), i?.SetUIActive(!1)
    }
    s80() {
        var e = this.o80(),
            i = this.l80(2, 1),
            t = this.l80(2, 2),
            r = this._80(2, 3);
        (i || t) && (i?.SetUIActive(e), t?.SetUIActive(!e)), r && (e ? LguiUtil_1.LguiUtil.SetLocalTextNew(r,
            "NewPlayer_Experience_004") : LguiUtil_1.LguiUtil.SetLocalTextNew(r,
            "NewPlayer_Experience_003")), this.u80(!e)
    }
    o80() {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10023005)
    }
    u80(e) {
        var i = this.GetButton(2);
        i?.SetSelfInteractive?.(!0), i?.SetEnable?.(!0), i?.SetLivenessLock?.(e), i?.RefreshLivenessLock?.(e), i
            ?.SetShowLock?.(e)
    }
    c80(i) {
        i = this.GetButton(i)
            ?.GetOwner();
        if (i?.IsValid()) {
            let e = LguiUtil_1.LguiUtil.GetComponentsRegistry(i);
            if (e?.IsValid() || (i = LguiUtil_1.LguiUtil.GetChildActorByHierarchyIndex(i, 0), (e = i ?
                        LguiUtil_1.LguiUtil.GetComponentsRegistry(i) : void 0)
                    ?.IsValid()) || (i = i ? LguiUtil_1.LguiUtil.GetChildActorByHierarchyIndex(i, 0) : void 0,
                    e = i ? LguiUtil_1.LguiUtil.GetComponentsRegistry(i) : void 0), e?.IsValid()) return e
        }
    }
    l80(e, i) {
        e = this.c80(e);
        if (e && !(i >= e.Components.Num())) return e.Components.Get(i)
            ?.GetComponentByClass(UE.UIItem.StaticClass())
    }
    _80(e, i) {
        e = this.c80(e);
        if (e && !(i >= e.Components.Num())) return e.Components.Get(i)
            ?.GetComponentByClass(UE.UIText.StaticClass())
    }
    liv(e, i) {
        var t = this.l80(e, 4);
        t ? t.SetUIActive(i) : this.GetButton(e)
            ?.SetRedDotVisible?.(i)
    }
}
exports.ActivitySubViewNewPlayerSupportActivityV2 = ActivitySubViewNewPlayerSupportActivityV2;
//# sourceMappingURL=ActivitySubViewNewPlayerSupportActivityV2.js.map
