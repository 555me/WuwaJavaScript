"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewPlayerSupportTrialRoleView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../../Ui/UiLayer"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    RoleController_1 = require("../../../../RoleUi/RoleController"),
    RoleTagMediumIconItem_1 = require("../../../../RoleUi/RoleTag/RoleTagMediumIconItem"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityRoleDescribeComponent_1 = require("../../UniversalComponents/ActivityRoleDescribeComponent"),
    ActivityNewPlayerSupportDefine_1 = require("../ActivityNewPlayerSupportDefine"),
    NewPlayerSupportRoleCommonItem_1 = require("./NewPlayerSupportRoleCommonItem"),
    NewPlayerSupportRoleSpineItem_1 = require("./NewPlayerSupportRoleSpineItem"),
    NewPlayerSupportTrialRoleListComponent_1 = require("./NewPlayerSupportTrialRoleListComponent");
class ActivityNewPlayerSupportTrialRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.nOf = void 0, this.uNf = void 0, this.aOf = void 0, this.hOf = new Map, this.lOf = void 0, this._Of = void 0, this.jUa = void 0, this.yil = void 0, this.$pt = void 0, this.Ygg = !1, this.C5t = void 0, this.zgg = 3e4, this.LoadingSequencePlayer = void 0, this.lyt = () => {
            this.Ygg || this.CloseMe()
        }, this.uOf = e => {
            e = this.yil.GetTrialRoleByGroupId(e);
            e && (this.uNf = e, this.cNf())
        }, this.wjf = (e, i) => {
            var t = this.uNf.TrialRoleId;
            (ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList ?? []).includes(t) ? this.Jgg() : this.Zgg()
        }, this.Pjf = (e, i, t) => {
            var s = this.uNf.TrialRoleId;
            this.t5t(s !== e && s === i)
        }, this.fOf = () => {
            if (!this.Ygg) {
                var e = [];
                for (const t of this.yil.GetTrialRoleList()) e.push(t.GetPreviewTrialRoleId());
                var i = this.uNf?.GetPreviewTrialRoleId();
                RoleController_1.RoleController.OpenRoleMainView(1, i, e, void 0)
            }
        }, this.gOf = () => {
            var e;
            this.Ygg || ModelManager_1.ModelManager.TrialRoleModel.CheckCanOperateTrialRole() && (this.uNf?.CanUpgrade() ?? !1) && (e = this.uNf?.TrialRoleId) && this.yil.GetRequestTrialRoleLvUpFunc()?.(e)
        }, this.pOf = () => {
            var e;
            this.Ygg || ModelManager_1.ModelManager.TrialRoleModel.CheckCanOperateTrialRole() && (e = this.uNf?.TrialRoleId) && this.yil.GetRequestSetCurUseTrialRoleFunc()?.(e, this.R3g)
        }, this.R3g = e => {
            var i = this.uNf.TrialRoleId;
            (ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList ?? []).includes(i) || ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() || ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(426)).FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.EditFormationController.OpenEditFormationView()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i))
        }, this.vOf = () => {
            this.Ygg || ControllerHolder_1.ControllerHolder.EditFormationController.OpenEditFormationView()
        }, this._ti = () => {
            this.Ygg || ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.yil.HelpId)
        }, this.CIf = (e, i) => {
            "Sequence_Role_Switch" === i && this.g0o()
        }, this.eCg = (e, i) => {
            "Sequence_Change_Number" === i && (i = this.uNf.TrialRoleConfig, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), "Text_PlayerLevelNum_Text", i.Level))
        }, this.tCg = () => !this.Ygg
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIButtonComponent],
            [17, UE.UIText],
            [18, UE.UIItem]
        ], this.BtnBindInfo = [
            [16, this.fOf],
            [11, this.gOf],
            [4, this.pOf],
            [5, this.vOf],
            [8, this._ti]
        ]
    }
    async OnBeforeStartAsync() {
        this.yil = this.OpenParam, await this.yOf(), this.SOf(), this.U4m(), this.nOf.RefreshDefaultSelected(this.yil.SelectedGroupId)
    }
    OnBeforeDestroy() {
        this.$pt = void 0, this.LoadingSequencePlayer = void 0, (this.GetItem(3)?.GetOwner())?.OnSequencePlayEvent.Unbind(), this.RootActor?.OnSequencePlayEvent.Unbind(), this.hOf.clear(), this.BCe()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCurTrialRoleGroupChanged, this.wjf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupTrialRoleChanged, this.Pjf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCurTrialRoleGroupChanged, this.wjf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGroupTrialRoleChanged, this.Pjf)
    }
    async yOf() {
        this.nOf = new NewPlayerSupportTrialRoleListComponent_1.NewPlayerSupportTrialRoleListComponent(this.yil), this.nOf.SetSelectRoleItemCallback(this.uOf), this.nOf.SetCanSelectRoleItemCallback(this.tCg), await this.nOf.CreateThenShowByActorAsync(this.GetItem(15).GetOwner())
    }
    SOf() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.lyt), this.lqe.SetTitleLocalText(this.yil.CaptionText), this.lqe.SetTitleIcon(this.yil.CaptionIcon)
    }
    U4m() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.GetItem(3).GetOwner().OnSequencePlayEvent.Bind(this.CIf), this.RootActor.OnSequencePlayEvent.Bind(this.eCg), this.LoadingSequencePlayer = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(18))
    }
    async cNf() {
        await this.cOf(!0), this.t5t(), this.xjt()
    }
    async cOf(e = !1) {
        var i = this.uNf.TrialRoleConfig;
        StringUtils_1.StringUtils.IsBlank(i.SpinePrefabResource) ? await this.MOf() : await this.EOf(), e ? (this.$pt.StopPlayingSequence(!1, !0), this.$pt.PlayLevelSequenceByName("Role_Switch", !0)) : this.g0o()
    }
    g0o() {
        var e, i, t = this.uNf.TrialRoleConfig;
        for ([e, i] of this.hOf) i.SetUiActive(e === t.GroupId);
        this.lOf?.Update(t)
    }
    t5t(e = !1) {
        this.GetItem(18).SetUIActive(!1);
        var i = this.uNf.TrialRoleId,
            t = this.uNf.TrialRoleGroupId,
            s = this.uNf.RealRoleId,
            r = ConfigManager_1.ConfigManager.ActivityRoleTrialConfig.GetRoleTrialRoleConfigByRoleId(s).RoleStand;
        const o = this.GetTexture(2);
        this.SetTextureByPath(r, o, void 0, () => {
            o.SetSizeFromTexture()
        });
        var r = this.IOf(s),
            s = (StringUtils_1.StringUtils.IsBlank(r) || this.GetTexture(1)?.SetColor(UE.Color.FromHex(r)), this.TOf(), this.bOf(), this.uNf.CanUpgrade() ?? !1),
            r = this.uNf.IsUnlocked() ?? !1,
            i = this.yil.GetCurUseTrialRoleId() === i,
            i = (this.GetItem(10).SetUIActive(!r), this.GetButton(11).RootUIComp.SetUIActive(s), this.GetItem(12).SetUIActive(s), this.GetItem(9).SetUIActive(r && i), this.GetButton(5).RootUIComp.SetUIActive(r && i), this.GetButton(4).RootUIComp.SetUIActive(r && !i), r || (s = this.yil.GetTrialRoleGroupUnlockDesc(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17), s)), this.uNf.GetPreviewTrialRoleId()),
            r = ConfigManager_1.ConfigManager.TrialRoleConfig.GetTrialRoleConfig(i),
            t = ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "Text_WorldLevelNum_Text", t), e ? this.$pt.PlayLevelSequenceByName("Saoguang") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), "Text_PlayerLevelNum_Text", r.Level)
    }
    async TOf() {
        var e = this.uNf?.TrialRoleId,
            e = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetRoleConfigByTrialRoleId(e),
            e = ModelManager_1.ModelManager.RoleModel.GetRoleTagByRoleInfo(e),
            i = void 0 !== e && 0 < e.length;
        this.GetItem(14)?.SetUIActive(i), i && (this._Of || (this._Of = new RoleTagMediumIconItem_1.RoleTagMediumIconItem, i = this.GetItem(14).GetOwner(), await this._Of.CreateThenShowByActorAsync(i)), this._Of.Refresh(e[0], !1, 0))
    }
    async bOf() {
        this.jUa || (this.jUa = new ActivityRoleDescribeComponent_1.ActivityRoleDescribeComponent, e = this.GetItem(13).GetOwner(), await this.jUa.CreateThenShowByActorAsync(e));
        var e = this.uNf?.RealRoleId;
        this.jUa.Update(e)
    }
    async EOf() {
        var e, i = this.uNf.TrialRoleConfig,
            t = i.GroupId;
        let s = this.hOf.get(t);
        s || (s = new NewPlayerSupportRoleSpineItem_1.NewPlayerSupportRoleSpineItem, i = i.SpinePrefabResource, e = this.GetItem(3), await s.CreateByResourceIdAsync(i, e), this.hOf.set(t, s)), this.lOf = s
    }
    async MOf() {
        var e, i;
        this.aOf || (e = new NewPlayerSupportRoleCommonItem_1.NewPlayerSupportRoleCommonItem, i = this.GetItem(3), await e.CreateThenShowByResourceIdAsync("UiItem_BaseGachaPool", i), this.aOf = e), this.lOf = this.aOf
    }
    xjt() {
        this.lOf?.PlaySwitchSeq()
    }
    IOf(e) {
        return ActivityNewPlayerSupportDefine_1.roleBgColor[e]
    }
    Zgg() {
        this.t5t()
    }
    async Jgg() {
        this.Ygg || (await this.iCg(), this.Zgg())
    }
    E5t() {
        this.C5t || (this.GetItem(18).SetUIActive(!0), UiLayer_1.UiLayer.SetShowMaskLayer("TrialRoleViewClosing", !0), this.LoadingSequencePlayer.PlaySequence("Progressing"), this.C5t = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.GetItem(18).SetUIActive(!1), UiLayer_1.UiLayer.SetShowMaskLayer("TrialRoleViewClosing", !1)
        }, this.zgg))
    }
    async iCg() {
        this.Ygg = !0, this.E5t(), await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, this.BCe(), this.GetItem(18).SetUIActive(!1), UiLayer_1.UiLayer.SetShowMaskLayer("TrialRoleViewClosing", !1), this.Ygg = !1
    }
    BCe() {
        this.C5t && (TimerSystem_1.GameplayTimerSystem.Has(this.C5t) && TimerSystem_1.GameplayTimerSystem.Remove(this.C5t), this.C5t = void 0)
    }
}
exports.ActivityNewPlayerSupportTrialRoleView = ActivityNewPlayerSupportTrialRoleView;
//# sourceMappingURL=ActivityNewPlayerSupportTrialRoleView.js.map