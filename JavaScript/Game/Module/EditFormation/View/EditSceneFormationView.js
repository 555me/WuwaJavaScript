"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EditSceneFormationView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    BuffItemControl_1 = require("../../BuffItem/BuffItemControl"),
    CommonTabComponentData_1 = require("../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithTitle_1 = require("../../Common/TabComponent/TabComponentWithTitle"),
    EditFormationTabItem_1 = require("../../Common/TabComponent/TabItem/EditFormationTabItem"),
    QuickRoleSelectView_1 = require("../../RoleSelect/QuickRoleSelectView"),
    TeamRoleSelectView_1 = require("../../RoleSelect/TeamRoleSelectView"),
    RoleUtils_1 = require("../../RoleUi/RoleUtils"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    EditFormationController_1 = require("../EditFormationController"),
    EditFormationDefine_1 = require("../EditFormationDefine"),
    ExitSkillView_1 = require("./ExitSkill/ExitSkillView"),
    SceneFormationRoleItem_1 = require("./Item/SceneFormationRoleItem"),
    exitSkillIconList = [6, 7, 8],
    teamRoleSlotList = [11, 12, 13];
class EditSceneFormationView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Ivt = void 0, this.l5t = [], this._5t = 0, this.u5t = 0, this.c5t = -1, this
            .m5t = !1, this.d5t = void 0, this.Dad = !0, this.DOf = !0, this.aPg = !0, this.L5t = e => {
                this.m5t || (ModelManager_1.ModelManager.EditFormationModel.IsMyPosition(e) ? (this.u5t = e,
                        UiManager_1.UiManager.IsViewShow("TeamSceneRoleSelectView") || (UiManager_1
                            .UiManager.OpenView("TeamSceneRoleSelectView", this.D5t()), UiSceneManager_1
                            .UiSceneManager.SelectFormationPosition = this.u5t, UiCameraAnimationManager_1
                            .UiCameraAnimationManager.PushCameraHandleByOpenView(EditFormationDefine_1
                                .formationPositionToCameraRecord[this.u5t], void 0, !0)), this.k4t(!1)) :
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("IsNotMyRole"))
            }, this.W4t = e => {
                var i = ModelManager_1.ModelManager.EditFormationModel,
                    e = i.IsInEditingFormation(this._5t, e),
                    t = i.GetEditingRoleIdList(this._5t);
                let o = !0;
                return o = t && !i.GetEditingRoleId(this._5t, this.u5t) && e ? !1 : o
            }, this.Q4t = e => {
                var i, t;
                if (e) return this.E4t(e) ? "EditBattleTeamRevive" : (t = (i = ModelManager_1.ModelManager
                        .EditFormationModel)
                    .IsInEditingFormation(this._5t, e), e = i.GetEditingRolePosition(this._5t, e), i
                    .GetEditingRoleIdList(this._5t) ? i.GetEditingRoleId(this._5t, this.u5t) ? t ?
                    void 0 === e ? "JoinText" : e === this.u5t ? "GoDownText" : "ChangeText" :
                    "ChangeText" : t ? "ChangeText" : "JoinText" : "JoinText")
            }, this.F4t = () => {
                if (!UiManager_1.UiManager.IsViewShow("ExitSkillView")) {
                    var e = new ExitSkillView_1.ExitSkillViewData;
                    for (const a of this.l5t) {
                        var i = a.GetConfigId(),
                            t = a.GetOnlineIndex(),
                            o = a.GetPlayer();
                        e.AddData(i, t, o)
                    }
                    UiManager_1.UiManager.OpenView("ExitSkillView", e)
                }
            }, this.X4t = e => {
                this.k4t(!0);
                var i, t = ModelManager_1.ModelManager.EditFormationModel,
                    o = t.GetEditingRolePosition(this._5t, e),
                    a = this.u5t;
                UiSceneManager_1.UiSceneManager.SelectFormationPosition = -1, UiCameraAnimationManager_1
                    .UiCameraAnimationManager.PushCameraHandleByOpenView(this.Info.Name, void 0, !0), t
                    .IsInEditingFormation(this._5t, e) ? t.GetEditingRoleId(this._5t, a) ? o === a ? (Log_1.Log
                        .CheckInfo() && Log_1.Log.Info("Formation", 48, "编队角色位置相同，换下", ["位置", a]), t
                        .SetEditingRoleId(this._5t, a)) : (i = t.GetEditingRoleId(this._5t, a), Log_1.Log
                        .CheckInfo() && Log_1.Log.Info("Formation", 48, "编队角色更换"), t.SetEditingRoleId(this._5t,
                            a, e), t.SetEditingRoleId(this._5t, o, i)) : (Log_1.Log.CheckInfo() && Log_1.Log
                        .Info("Formation", 48, "编队角色换下", ["位置", o]), t.SetEditingRoleId(this._5t, o)) : (Log_1
                        .Log.CheckInfo() && Log_1.Log.Info("Formation", 48, "编队角色加入", ["位置", a], ["roleId", e]),
                        t.SetEditingRoleId(this._5t, this.u5t, e), this.T5t(e))
            }, this.g5t = e => {
                this.IsDestroyOrDestroying || (this.M3e(), this.f5t(this._5t, e))
            }, this.S4t = e => {
                var i, t, o, a;
                return this.E4t(e) ? (BuffItemControl_1.BuffItemControl.TryUseResurrectionItem(e), !1) : (i = (
                        t = ModelManager_1.ModelManager.EditFormationModel)
                    .IsInEditingFormation(this._5t, e), a = t.GetCurrentFormationId === this._5t, o = (t = t
                        .GetEditingRoleIdList(this._5t)) && 1 === t.length, a && i && o ? (
                        ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                            "EditBattleTeamRoleEmpty"), !1) : (a = this.u5t - 1, RoleUtils_1.RoleUtils
                        .HasMultiTrialRole(e, t, a) ? (ScrollingTipsController_1.ScrollingTipsController
                            .ShowTipsById("EditBattleTeamMultiTrialRole"), !1) : !RoleUtils_1.RoleUtils
                        .HasSameRole(e, t, a) || (ScrollingTipsController_1.ScrollingTipsController
                            .ShowTipsById("EditBattleTeamSameRole"), !1)))
            }, this.M4t = e => this.E4t(e), this.v4t = e => !ModelManager_1.ModelManager.EditFormationModel
            .IsInEditingFormation(this._5t, e), this.p5t = () => {
                this.m5t || this.v5t() && (this.sn_(), this.E5t())
            }, this.G4t = () => {
                if (!UiManager_1.UiManager.IsViewOpen("QuickRoleSelectView")) {
                    var e = ModelManager_1.ModelManager.EditFormationModel,
                        i = new Array,
                        e = e.GetEditingRoleIdList(this._5t);
                    if (e)
                        for (const t of e) i.push(t);
                    e = ModelManager_1.ModelManager.RoleModel.GetRoleDataList(this.aPg), e =
                        new QuickRoleSelectView_1.QuickRoleSelectViewData(5, i, e);
                    e.CanConfirm = this.S5t, e.OnConfirm = this.N4t, e.OnBack = this.y5t, e.OnHideFinish = this
                        .Mzf, e.CanSelectRole = this.nJf, e.CanUseSpecialTrialRole = this.DOf, UiManager_1
                        .UiManager.OpenView("QuickRoleSelectView", e, (e, i) => {
                            e && this.AddChildViewById(i)
                        }), this.k4t(!1)
                }
            }, this.S5t = e => {
                var i = ModelManager_1.ModelManager.EditFormationModel;
                if (this._5t !== i.GetCurrentFormationId) return !0;
                if (e.length <= 0) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                    "EditBattleTeamRoleEmpty"), !1;
                let t = !0;
                for (const o of e)
                    if (!i.IsRoleDead(o)) {
                        t = !1;
                        break
                    } return !t || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                    "EditFormationAllDead"), !1)
            }, this.Mzf = () => {
                this.IsDestroyOrDestroying || (this.M3e(), this.f5t(this._5t), this.k4t(!0))
            }, this.nJf = (e, i) => RoleUtils_1.RoleUtils.HasMultiTrialRole(e, i) ? (ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsById("EditBattleTeamMultiTrialRole"), !1) : !RoleUtils_1
            .RoleUtils.HasSameRole(e, i) || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                "EditBattleTeamSameRole"), !1), this._a_ = e => {
                var i, t, o, a, r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
                r ? (i = r.GetRoleSkinId(), t = r.GetLevelData()
                    ?.GetLevel(), r = r.GetName(), o = ModelManager_1.ModelManager.CreatureModel
                    .GetPlayerId(), a = ModelManager_1.ModelManager.PlayerInfoModel
                .GetThirdPartyOnlineId() ?? "", this.t5t(this.u5t, e, i, t, r, 0, o, a)) : this.t5t(this
                    .u5t)
            }, this.N4t = i => {
                this.k4t(!0);
                var t = ModelManager_1.ModelManager.EditFormationModel;
                for (let e = 0; e < EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++) {
                    var o = e <= i.length ? i[e] : 0,
                        a = e + 1;
                    t.SetEditingRoleId(this._5t, a, o, !1)
                }
            }, this.I5t = () => {
                this.m5t || this._5t === this.c5t && !this.v5t() || (this.an_(), this.E5t())
            }, this.R6e = (e, i) => {
                return new EditFormationTabItem_1.EditFormationTabItem
            }, this.yqe = e => {
                var i = EditFormationDefine_1.FORMATION_SPRITES[e],
                    i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i),
                    e = e + 1,
                    t = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("TeamText"),
                    i = new CommonTabData_1.CommonTabData(i, new CommonTabTitleData_1.CommonTabTitleData(t, e));
                return i.SetSmallIcon(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "SP_TeamTitle")), i
            }, this.$4t = e => {
                this.m5t || (e = e + 1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5, "当点击编队按钮时", [
                    "formationId", e
                ]), this.f5t(e), this._5t = e, this.M3e())
            }, this.y5t = () => {
                this.k4t(!0), UiSceneManager_1.UiSceneManager.SelectFormationPosition = -1,
                    UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByOpenView(this.Info
                        .Name, void 0, !0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UISpriteTransition],
            [7, UE.UISpriteTransition],
            [8, UE.UISpriteTransition],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.F4t],
            [2, this.p5t],
            [4, this.I5t],
            [5, this.G4t]
        ]
    }
    async OnBeforeStartAsync() {
        this.Dad = this.OpenParam ?? !0;
        var i = 0 !== ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState(),
            i = (this.aPg = ModelManager_1.ModelManager.RoleModel.CanUseSpecialTrialRole(), this.DOf = this
                .aPg && !i, ModelManager_1.ModelManager.EditFormationModel),
            t = i.GetCurrentFormationId;
        if (void 0 === t) Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 48, "打开大世界编队界面时，当前编队为空");
        else {
            this._5t = t, this.c5t = t, i.InitEditingFormationMap(), await this.Y4t();
            let e = 1;
            var o = [];
            for (const n of teamRoleSlotList) {
                var a = this.GetItem(n),
                    r = new SceneFormationRoleItem_1.SceneFormationRoleItem(e);
                r.BindOnSelectRole(this.L5t), o.push(r.CreateThenShowByActorAsync(a.GetOwner())), this.l5t.push(
                    r), e++
            }
            this.M3e(), await Promise.all(o);
            t = ModelManager_1.ModelManager.GameModeModel.IsMulti;
            this.GetButton(2)
                .RootUIComp.SetUIActive(!t), this.GetButton(5)
                .RootUIComp.SetUIActive(!t), this.GetItem(9)
                .SetUIActive(!1), this.k4t(!0)
        }
    }
    OnBeforeShow() {
        var e;
        ModelManager_1.ModelManager.GameModeModel.IsMulti || (e = this._5t - 1, this.Ivt.SelectToggleByIndex(e),
            this.Ivt.ScrollToToggleByIndex(e), e = ModelManager_1.ModelManager.EditFormationModel
            .GetCurrentFormationId - 1, this.Ivt.GetTabItemByIndex(e)
            .ShowTeamBattleTips()), this.f5t(this._5t)
    }
    OnHandleLoadScene() {
        for (const e of this.l5t) e.OnHandleLoadScene()
    }
    async Y4t() {
        var e = this.GetItem(0),
            i = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.$4t, this.yqe);
        this.Ivt = new TabComponentWithTitle_1.TabComponentWithTitle(e, i), ModelManager_1.ModelManager
            .GameModeModel.IsMulti || (this.Ivt.SetCanChange(() => !(0 < ControllerHolder_1.ControllerHolder
                    .FormationDragController.DraggingIndex) && (this._5t !== ModelManager_1.ModelManager
                    .EditFormationModel.GetCurrentFormationId || this.v5t())), await this.Ivt
                .RefreshTabItemAsync(EditFormationDefine_1.MAX_FORMATION_ID))
    }
    f5t(s, e) {
        var l = ModelManager_1.ModelManager.EditFormationModel,
            i = this.GetButton(1)
            .RootUIComp;
        if (l.GetEditingRoleIdList(s)
            .length <= 0) {
            for (const t of this.l5t) t.ResetRole();
            i.SetUIActive(!1)
        } else {
            i.SetUIActive(!0);
            var h, _, m, g, M = ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance();
            for (let n = 1; n <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; n++)
                if (!e || e.includes(n)) {
                    let e = 0,
                        i = 0,
                        t = "",
                        o = 0,
                        a = 0,
                        r = "";
                    l.IsMyPosition(n) ? (_ = ModelManager_1.ModelManager.RoleModel, e = l.GetEditingRoleId(s,
                        n), (m = _.GetRoleDataById(e)) ? (h = m.GetLevelData(), m = m.GetRoleSkinId(), i = h
                            .GetLevel(), a = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), r =
                            ModelManager_1.ModelManager.PlayerInfoModel.GetThirdPartyOnlineId() ?? "",
                            ModelManager_1.ModelManager.GameModeModel.IsMulti ? (t = ModelManager_1
                                .ModelManager.FunctionModel.GetPlayerName() ?? "", o = ModelManager_1
                                .ModelManager.OnlineModel.GetCurrentTeamListById(a)
                                ?.PlayerNumber ?? 1) : t = _.GetRoleName(e), this.t5t(n, e, m, i, t, o, a,
                                r)) : this.t5t(n)) : !(h = l.GetCurrentFormationData?.GetRoleDataByPosition(
                        n)) || (a = h.PlayerId, _ = ModelManager_1.ModelManager.CreatureModel
                        .GetScenePlayerData(a), M && !_) ? this.t5t(n) : (e = h.ConfigId, m = ModelManager_1
                        .ModelManager.OnlineModel.GetWorldTeamPlayerFightInfo(a), g = h.RoleSkinId, i = h
                        .Level, t = m?.Name ?? "", r = m?.ThirdPartyOnlineName ?? "", o = ModelManager_1
                        .ModelManager.OnlineModel.GetCurrentTeamListById(a)
                        ?.PlayerNumber ?? 1, this.t5t(n, e, g, i, t, o, a, r))
                }
        }
    }
    t5t(e, i = 0, t = 0, o = 0, a = "", r = 0, n = 0, s = "") {
        var e = e - 1,
            l = this.l5t[e],
            e = this.GetUiSpriteTransition(exitSkillIconList[e]);
        let h = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_TeamRoleSkillNone");
        if (i) {
            l.Refresh(i, t, o, a, r, n, s, this.DOf);
            t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i)
                ?.SkillId;
            if (t)
                for (const _ of ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillList(t))
                    if (_.SkillType === EditFormationDefine_1.EXIT_SKILL_TYPE) {
                        h = _.Icon;
                        break
                    }
        } else l.ResetRole();
        this.SetSpriteTransitionByPath(h, e)
    }
    M3e() {
        if (!ModelManager_1.ModelManager.GameModeModel.IsMulti) {
            var t, o = this._5t !== ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationId;
            let e = o,
                i = (e && !this.DOf && (t = ModelManager_1.ModelManager.EditFormationModel.GetEditingRoleIdList(
                        this._5t), e = !t.some(e => RoleUtils_1.RoleUtils.IsSpecialTrialRole(e))), this
                    .GetButton(2)
                    .SetSelfInteractive(e), void 0);
            i = o ? "EditBattleTeamFight" : "EditBattleTeamFighting", LguiUtil_1.LguiUtil.SetLocalText(this
                .GetText(3), i)
        }
    }
    OnHandleReleaseScene() {
        for (const e of this.l5t) e.OnHandleReleaseScene()
    }
    D5t() {
        var e = ModelManager_1.ModelManager.EditFormationModel,
            i = ModelManager_1.ModelManager.RoleModel.GetRoleDataList(this.aPg),
            t = e.GetEditingRoleId(this._5t, this.u5t),
            t = new TeamRoleSelectView_1.TeamRoleSelectViewData(5, t, i, this.X4t, this.y5t, this.u5t),
            i = (t.SetGetConfirmButtonEnableFunction(this.W4t), t.SetGetConfirmButtonTextFunction(this.Q4t), t
                .SetHideFinishCallBack(this.g5t), t.SetConfirmCheckFunction(this.S4t), t.IsNeedRevive = this
                .M4t, t.CanJoinTeam = this.v4t, t.OnRoleSelect = this._a_, t.CanUseSpecialTrialRole = this.DOf,
                e.GetEditingRoleIdList(this._5t));
        return t.FormationRoleList = i, t
    }
    E4t(e) {
        var i, t;
        return !(!ModelManager_1.ModelManager.GameModeModel.IsMulti || (t = (i = ModelManager_1.ModelManager
                .EditFormationModel)
            .IsInEditingFormation(this._5t, e), ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)
            ?.IsTrialRole()) || t || !i.IsRoleDead(e))
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var i = Number(e[0]);
        if (0 !== i) {
            i = this.l5t[i - 1]?.GetRootItem();
            if (i) return [i, i]
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 53, "聚焦引导extraParam项配置有误", ["configParams", e])
    }
    T5t(e) {
        var i, t = (ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e))
            ?.GetRoleSkinId();
        t ? (i = ConfigManager_1.ConfigManager.AudioConfig?.GetRoleConfig(t)
                ?.JoinTeamEvent) && (AudioSystem_1.AudioSystem.PostEvent("play_ui_fx_spl_team_role_choose"),
                AudioSystem_1.AudioSystem.PostEvent(i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42,
                "[Game.EditFormationView] PostEvent", ["Event", i], ["skinId", t]) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("Audio", 42, "[Game.EditFormationView] 没有皮肤ID", ["roleId", e])
    }
    v5t() {
        var e = ModelManager_1.ModelManager.EditFormationModel,
            i = e.GetEditingRoleIdList(this._5t);
        if (0 === i.length) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
            "EditBattleTeamNoRole"), !1;
        let t = !0;
        for (const o of i)
            if (!e.IsRoleDead(o)) {
                t = !1;
                break
            } return t ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
            "EditFormationAllDead"), !1) : !(!this.DOf && i.some(e => RoleUtils_1.RoleUtils
            .IsSpecialTrialRole(e)))
    }
    async sn_() {
        var e = ModelManager_1.ModelManager.GameModeModel.IsMulti;
        let i = !1;
        i = e ? await EditFormationController_1.EditFormationController.UpdateFightRoleRequest() :
            await EditFormationController_1.EditFormationController.EditFormationRequest(this._5t), this.c5t =
            this._5t, !e && i && ModelManager_1.ModelManager.EditFormationModel.ApplyCurrentFormationData(this
                .c5t), this.M5t()
    }
    E5t() {
        this.d5t || (UiLayer_1.UiLayer.SetShowMaskLayer("EditFormationViewClosing", !0), this.d5t =
            TimerSystem_1.GameplayTimerSystem.Delay(() => {
                this.k4t(!1), this.GetButton(1)
                    .RootUIComp.SetUIActive(!1), this.GetItem(9)
                    .SetUIActive(!0)
            }, EditFormationDefine_1.DELAY_SHOW_LOADING))
    }
    async M5t() {
        this.m5t = !0, await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, UiLayer_1
            .UiLayer.SetShowMaskLayer("EditFormationViewClosing", !1), this.xad()
    }
    xad() {
        this.Dad ? UiManager_1.UiManager.ResetToBattleView() : this.CloseMe()
    }
    async an_() {
        var e = ModelManager_1.ModelManager.GameModeModel.IsMulti;
        let i = !1;
        var t = ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationId,
            t = (i = e ? await EditFormationController_1.EditFormationController.UpdateFightRoleRequest() :
                await EditFormationController_1.EditFormationController.EditFormationRequest(t), this._5t === t
                );
        !e && t && i && ModelManager_1.ModelManager.EditFormationModel.ApplyCurrentFormationData(this.c5t), this
            .M5t()
    }
    k4t(e) {
        var i = this.GetButton(4)
            .GetOwner()
            .GetComponentByClass(UE.UIItem.StaticClass());
        i && i.SetUIActive(e)
    }
}
exports.EditSceneFormationView = EditSceneFormationView;
//# sourceMappingURL=EditSceneFormationView.js.map
