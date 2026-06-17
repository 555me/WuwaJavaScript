"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryRoleEquipItem = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    TeamRoleSelectView_1 = require("../../../../RoleSelect/TeamRoleSelectView"),
    RoleController_1 = require("../../../../RoleUi/RoleController"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    HonamiStoryController_1 = require("../../../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../../../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../../../HonamiStoryUtil"),
    HonamiStoryWeaponToggleItem_1 = require("../../Items/HonamiStoryWeaponToggleItem"),
    HonamiStoryEquipGridItem_1 = require("./HonamiStoryEquipGridItem");
class HonamiStoryRoleEquipItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.xfd = e, this.OnEnterGridCb = void 0, this.OnExitGridCb = void 0, this.OnDownGridCb =
            void 0, this.OnClickedGridCb = void 0, this.OnMoreClickedCb = void 0, this.Xmt = void 0, this
            .Ufd = [], this.fcl = void 0, this.Lif = !1, this.zmm = e => {
                this.OnEnterGridCb && this.OnEnterGridCb(e)
            }, this.Jmm = () => {
                this.OnExitGridCb && this.OnExitGridCb()
            }, this.L0m = () => {
                this.OnDownGridCb && this.OnDownGridCb()
            }, this.hJs = (e, t, i) => {
                this.OnClickedGridCb && this.OnClickedGridCb(e, t, i)
            }, this.jR1 = () => {
                var e = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
                0 === e ? this.OnMoreClickedCb && this.OnMoreClickedCb(this) : 1 !== e && 2 !== e ||
                    ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                    ?.CloseTips()
            }, this.jYd = () => {
                var e = this.mQm(),
                    t = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon();
                ModelManager_1.ModelManager.HonamiStoryModel.AddLevel = [90, 90], t || !e ? this.jdf() : this
                    .$df()
            }, this.osa = e => {
                ModelManager_1.ModelManager.HonamiStoryModel.AddLevel = [-1, -1];
                var t, i, r, o = ModelManager_1.ModelManager.HonamiStoryModel.GetAllRoleIdList(),
                    a = this.xfd.GetRoleId();
                a === e ? -1 !== (t = o.indexOf(a)) && (o[t] = 0) : (t = ModelManager_1.ModelManager
                        .HonamiStoryModel.GetRoleEquipDataByRoleId(e), i = o.indexOf(e), r = o.indexOf(a), t &&
                        (o[i] = a), o[r] = e), HonamiStoryController_1.HonamiStoryController
                    .RequestHonamiStoryEquipRole(o)
            }, this.Q4t = e => {
                var t;
                if (e) return 0 === (t = this.xfd.GetRoleId()) ? "JoinText" : t === e ? "GoDownText" :
                    "ChangeText"
            }, this.E4t = e => {
                return !(ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)
                    ?.IsTrialRole() || !ModelManager_1.ModelManager.EditFormationModel.IsRoleDead(e))
            }, this.v4t = t => {
                var e = this.mQm(),
                    i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon();
                if (!e || i) return !1;
                e = this.xfd.GetRoleId();
                if (t !== e) {
                    var r = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(t);
                    if (ModelManager_1.ModelManager.EditFormationModel.IsRoleDead(t) && !r?.IsTrialRole())
                        return !1;
                    for (let e = 0; e < HonamiStoryDefine_1.HONAMI_ROLE_TEAM_COUNT; e++) {
                        var o = ModelManager_1.ModelManager.HonamiStoryModel.GetRoleEquipDataByPosition(e)
                            ?.GetRoleId() ?? 0,
                            a = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(o);
                        if (a && a.IsTrialRole()) {
                            a = ConfigManager_1.ConfigManager.RoleConfig?.GetTrialRoleConfig(o);
                            if (a && a.ParentId === t) return !1
                        }
                        if (r && r.IsTrialRole()) {
                            a = ConfigManager_1.ConfigManager.RoleConfig?.GetTrialRoleConfig(t);
                            if (a && o === a.ParentId) return !1
                        }
                    }
                }
                return !0
            }, this.HYd = () => {
                var t = ModelManager_1.ModelManager.HonamiStoryModel.GetAllRoleIdList();
                for (let e = 0; e < t.length; e++)(ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(t[e]))
                    ?.IsTrialRole() || ModelManager_1.ModelManager.RoleModel?.GetRoleInstanceById(t[e]) ||
                    ModelManager_1.ModelManager.HonamiStoryModel.UpdateRoleByPosition(0, e);
                this.g0o(), ModelManager_1.ModelManager.HonamiStoryModel.AddLevel = [-1, -1]
            }, this.dem = e => {
                var t = this.xfd.GetWeaponId(),
                    i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon();
                t <= 0 && i ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                    "HonamiStory_NoWeaponEquip") : (UiManager_1.UiManager.OpenView(
                    "HonamiStoryWeaponSelectView", this.xfd), this.fcl?.ResetToggleState())
            }, this.Jof = () => {
                this.fcl?.SetNewItemShow(!1)
            }
    }
    RegisterPanel(e) {
        this.Xmt = e
    }
    GetRoleEquipData() {
        return this.xfd
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.jYd],
            [5, this.jR1]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        e.push(this.kfd()), this.fcl = new HonamiStoryWeaponToggleItem_1.HonamiStoryWeaponToggleItem, this.fcl
            .BindWeaponToggleClick(this.dem), e.push(this.fcl.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryBackpackClickWeapon, this.Jof)
    }
    OnBeforeShow() {
        this.g0o(), this.a8l(), this.Pif()
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryBackpackClickWeapon, this.Jof)
    }
    g0o() {
        var e, t, i = this.xfd.GetRoleId();
        this.GetSprite(1)
            ?.SetUIActive(i <= 0), this.GetTexture(2)
            ?.SetUIActive(0 < i), i <= 0 || (e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i)) && (
                t = (void 0 !== (t = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(i)) ? t
                    .GetRoleSkinConfig() : e)
                .RoleHeadIconLarge, this.SetRoleIconByRoleIdOrSkinId(t, this.GetTexture(2), i, e.SkinId))
    }
    async kfd() {
        var t = this.xfd.GetPluginList(),
            i = [];
        for (let e = this.Ufd.length = 0; e < t.length; e++) i.push(this.Ofd(e));
        await Promise.all(i);
        for (let e = 0; e < t.length; e++) this.Ufd[e].Refresh(t[e], -1)
    }
    async Ofd(e) {
        var t = await this.qfd(),
            i = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerBackpackData();
        t.GetRootItem()
            .SetWidth(i.GetCellWidth()), t.GetRootItem()
            .SetHeight(i.GetCellHeight()), t.RegisterPanel(this.Xmt), t.SetPosition(this.xfd
                .GetHonamiStoryPluginPosition(e)), this.Ufd.push(t)
    }
    async RefreshUiAsync(e) {
        this.xfd = e, await this.Gfd(), this.g0o(), this.a8l(), this.Pif()
    }
    async Gfd() {
        var t = this.xfd.GetPluginList();
        if (this.Ufd.length < t.length) {
            var i = [];
            for (let e = this.Ufd.length; e < t.length; e++) i.push(this.Ofd(e));
            await Promise.all(i)
        }
        for (let e = 0; e < t.length; e++) {
            var r = t[e];
            this.Ufd[e].Refresh(r, -1), this.Ufd[e].Show()
        }
        if (this.Ufd.length > t.length)
            for (let e = t.length; e < this.Ufd.length; e++) this.Ufd[e].Hide()
    }
    async qfd() {
        var e = new HonamiStoryEquipGridItem_1.HonamiStoryEquipGridItem(!1);
        return e.OnEnterGridCb = this.zmm, e.OnExitGridCb = this.Jmm, e.OnDownGridCb = this.L0m, e
            .OnClickedGridCb = this.hJs, await e.CreateThenShowByResourceIdAsync("UiItem_HonamiStoryGrid", this
                .GetItem(4)), e
    }
    GetEquipItemByEventData(e) {
        for (const t of this.Ufd)
            if (HonamiStoryUtil_1.HonamiStoryUtil.CheckEventDataInItemViewport(e, t.GetRootItem(), !0)) return t
    }
    GetPluginItemList() {
        return this.Ufd
    }
    SetRoleTipOpenState(e) {
        var t = this.Aif();
        this.Lif = e, this.GetButton(5)
            ?.RootUIComp.SetUIActive(t && !e)
    }
    Pif() {
        var e = this.Aif();
        this.GetButton(5)
            ?.RootUIComp.SetUIActive(e && !this.Lif)
    }
    Aif() {
        var e, t;
        return !(!ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
            .IsBackpackView() && HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView() || (e = this.xfd
                .GetWeaponId() <= 0, t = 0 === this.xfd.GetEquipItemDataList()
                .length, e && t))
    }
    SetEnableState(e) {
        var t = 0 === e,
            i = 5 === e || 6 === e,
            r = t || i ? HonamiStoryDefine_1.HONAMI_ENABLE_ALPHA : HonamiStoryDefine_1.HONAMI_DISABLE_ALPHA,
            o = (this.GetButton(0)
                ?.RootUIComp.SetAlpha(r), this.GetButton(0)
                ?.RootUIComp.SetRaycastTarget(t), this.fcl?.SetIsEnable(t), this.GetButton(5)
                ?.RootUIComp.SetAlpha(r), this.GetButton(5)
                ?.RootUIComp.SetRaycastTarget(t), i || t || 3 === e),
            r = o ? HonamiStoryDefine_1.HONAMI_ENABLE_ALPHA : HonamiStoryDefine_1.HONAMI_DISABLE_ALPHA;
        this.GetItem(4)
            ?.SetAlpha(r);
        for (const a of this.Ufd) a.SetIsEnable(o)
    }
    RefreshState(e) {
        for (const t of this.Ufd) t.Refresh(t.GetData(), -1)
    }
    mQm() {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10111)
    }
    jdf() {
        const t = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon();
        var e = this.xfd.GetRoleId(),
            i = this.xfd.GetPosition(),
            r = ModelManager_1.ModelManager.HonamiStoryModel.GetAllRoleIdList(),
            o = [];
        for (const n of r) {
            var a = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(n);
            a && o.push(a)
        }
        e = new TeamRoleSelectView_1.TeamRoleSelectViewData(5, e, o, void 0, void 0, i + 1);
        e.FormationRoleList = r, e.IsNeedRevive = this.E4t, e.BackCallBack = this.HYd, e.ForFunction = 1, e
            .ShowLockPanel = e => !0, e.GetLockTextCallBack = e => t ? "HonamiStory_UnableSwitch1" :
            "HonamiStory_UnableSwitch2", RoleController_1.RoleController.OpenTeamRoleSelectView(e),
            AudioSystem_1.AudioSystem.PostEvent("play_ui_honamistory_roleselect_page_start")
    }
    $df() {
        var e = this.xfd.GetRoleId(),
            t = this.xfd.GetPosition(),
            i = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(!1);
        if (i) {
            var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(i.AreaInstId);
            if (r) {
                var o = ConfigManager_1.ConfigManager.EditBattleTeamConfig?.GetFightFormationConfig(r
                    .FightFormationId);
                if (o) {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("HonamiStory", 78, "OnRoleItemClicked 编队配置信息", [
                        "dungeonId", i.AreaInstId
                    ], ["formationId", r.FightFormationId]);
                    var i = o.TrialRole,
                        a = [],
                        n = [];
                    for (const _ of o.LimitRole) {
                        var s = ModelManager_1.ModelManager.RoleModel?.GetRoleInstanceById(_);
                        s && (a.push(_), n.push(s))
                    }
                    for (const m of i) {
                        var h, l = ConfigManager_1.ConfigManager.RoleConfig?.GetTrialRoleConfigByGroupId(m);
                        l && (h = l.ParentId, a.includes(h) || (h = ModelManager_1.ModelManager.RoleModel
                            ?.GetRoleDataById(l.Id)) && n.push(h))
                    }
                    n.sort((e, t) => e.IsTrialRole() ? 1 : -1);
                    r = new TeamRoleSelectView_1.TeamRoleSelectViewData(5, e, n, this.osa, void 0, t + 1);
                    r.FormationRoleList = ModelManager_1.ModelManager.HonamiStoryModel.GetAllRoleIdList(), r
                        .IsNeedRevive = this.E4t, r.GetConfirmButtonTextCallBack = this.Q4t, r
                        .GetConfirmButtonEnableCallBack = this.v4t, r.CanJoinTeam = this.v4t, r.BackCallBack =
                        this.HYd, r.ForFunction = 1, RoleController_1.RoleController.OpenTeamRoleSelectView(r),
                        AudioSystem_1.AudioSystem.PostEvent("play_ui_honamistory_roleselect_page_start")
                }
            }
        }
    }
    a8l() {
        var e = {
            WeaponId: this.xfd.GetWeaponId(),
            EquipData: this.xfd,
            UseWay: 0
        };
        this.fcl?.Refresh(e, !1, 0)
    }
    GuideFindPluginItemWithId(e) {
        for (const i of this.Ufd) {
            var t = i.GetData();
            if (t && t.GetItemId() === e) return (t = i.GetItemGridItem()
                ?.GetRootItem()) ? [t, t] : void 0
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (0 !== e.length && "AddBtn" === e[0])
            for (const i of this.Ufd) {
                var t = i.GetGuideUiItemAndUiItemForShowEx(e);
                if (t && 0 < t.length) return t
            }
    }
}
exports.HonamiStoryRoleEquipItem = HonamiStoryRoleEquipItem;
//# sourceMappingURL=HonamiStoryRoleEquipItem.js.map
