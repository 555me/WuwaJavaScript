"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.BabelTowerHardLevelRightItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    RoleDefine_1 = require("../../../../RoleUi/RoleDefine"),
    FormationRoleSkillBranchPopView_1 = require("../../../../RoleUi/RoleSkill/FormationRoleSkillBranchPopView"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    BabelTowerController_1 = require("../BabelTowerController"),
    BabelTowerLevelBuffItem_1 = require("../BabelTowerLevelBuffItem"),
    BabelTowerTeamItem_1 = require("../BabelTowerTeamItem");
class BabelTowerHardLevelRightItem extends UiPanelBase_1.UiPanelBase { constructor() { super(...arguments), this
                .OnClickBattleTeamCallBack = void 0, this.OnRoleTeamSelectComplete = void 0, this.xs_ = void 0, this
                .Rs_ = void 0, this.d8t = void 0, this.PGd = void 0, this.o_c = e => { var t = ConfigManager_1
                        .ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.PGd.BabelTowerLevelId),
                        i = t.IsDifficult,
                        r = t.OptionalBabelBuff,
                        a = [],
                        s = BabelTowerController_1.BabelTowerController.GetBabelTowerData(); for (const l of
                        r) { let e = 0;
                        i && (s.GetBuffIsLock(l) ? e = 1 : 0 < (o = s.GetBuffIsUse(l)) && o !== this.PGd
                            .BabelTowerLevelId && (e = 2)); var o = { Id: l, State: e, LevelId: this.PGd
                                ?.BabelTowerLevelId, IsRecommend: t.RecommendBuff.includes(l) };
                        a.push(o) } r = { LevelId: this.PGd.BabelTowerLevelId, CurrentSelectBuffList: [...this.PGd
                            .BuffList
                        ], ShowBuffId: e, MaxSelectBuffCount: t.OptionalBabelBuffNum, AllBuffList: a,
                        OnConfirmCallBack: this.Woc };
                    UiManager_1.UiManager.OpenView("BabelTowerBuffSelectView", r) }, this.Woc = e => { this.PGd
                        .BuffList = e, this.tst() }, this.Mfm = () => { this.OnClickBattleTeamCallBack?.() }, this
                .Ylo = () => { var t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
                        i = ModelManager_1.ModelManager.RoleModel; let r = !1; for (let e = 0; e < this.PGd.RoleList
                        .length; e++) { var a = this.PGd.RoleList[e],
                            s = i.GetRoleDataById(a)
                            ?.GetRoleId() ?? 0;
                        i.IsMainRole(s) && (a < RoleDefine_1.ROBOT_DATA_MIN_ID || ConfigManager_1.ConfigManager
                            .RoleConfig.GetTrialRoleConfig(a)
                            ?.Gender !== t) && (r = !0, this.PGd.RoleList[e] = 0) } if (r) { var e = []; for (const
                                o of this.PGd.RoleList) 0 !== o && e.push(o);
                        this.PGd.RoleList = e, this.$Q0(), this.RefreshTeamRole(), this.OnRoleTeamSelectComplete?.(
                            this.PGd.RoleList) } }, this.Ftv = () => { var e = this.zxC();
                    UiManager_1.UiManager.OpenView("RoleSkillBranchPopView", e) }, this.tPu = () => { var e =
                        BabelTowerController_1.BabelTowerController.GetSkillBranchIdListFromRoleList(this.PGd
                            .RoleList);
                    BabelTowerController_1.BabelTowerController.BabelTowerStartRequest(this.PGd.InstanceId, this.PGd
                        .RoleList, this.PGd.BabelTowerLevelId, this.PGd.BuffList, e) }, this.Ntv = () => { var e =
                        this.PGd?.RoleList.filter(e => 0 < e) ?? [],
                        t = e[e.length - 1] ?? 0,
                        e = this.tav(t, e);
                    ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainViewByParam({ AgentType: 0,
                        SelectRoleId: t, RoleIdList: e, TeamPositionType: 1,
                Source: 0 }) } } OnRegisterComponent() { this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIItem],
                [2, UE.UIText],
                [3, UE.UITexture],
                [4, UE.UIItem],
                [5, UE.UIText],
                [6, UE.UIItem],
                [7, UE.UIItem],
                [8, UE.UIItem],
                [9, UE.UIItem],
                [10, UE.UIButtonComponent],
                [11, UE.UIButtonComponent],
                [12, UE.UIButtonComponent]
            ], this.BtnBindInfo = [
                [12, this.tPu],
                [11, this.Ntv],
                [10, this.Ftv]
            ] } OnAddEventListener() { EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleChangeEnd, this
                .Ylo) } OnRemoveEventListener() { EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnRoleChangeEnd, this.Ylo) } async OnBeforeStartAsync() { await this.Vtv(), await this
            .gzg() } async Vtv() { this.xs_ = new BabelTowerLevelBuffItem_1.BabelTowerLevelBuffItem, await this.xs_
                    .CreateThenShowByActorAsync(this.GetItem(6)
                        .GetOwner()), this.xs_.OnClickBtnCallBack = this.o_c, this.Rs_ =
                    new BabelTowerLevelBuffItem_1.BabelTowerLevelBuffItem, await this.Rs_
                    .CreateThenShowByActorAsync(this.GetItem(7)
                        .GetOwner()), this.Rs_.OnClickBtnCallBack = this.o_c } async gzg() { this.d8t =
                        new BabelTowerTeamItem_1.BabelTowerTeamItem, this.d8t.OnClickBtnCallBack = this.Mfm,
                        await this.d8t.CreateByActorAsync(this.GetItem(8)
                            .GetOwner()), this.d8t.SetActive(!0) } OnBeforeShow() { this.GetButton(11)
                        ?.RootUIComp.SetUIActive(!1), this.PGd && (this.Otv(), this.$Q0(), this
                        .RefreshTeamRole(), this.JxC()) } SetLevelInfo(e) { this.PGd = e; var e =
                        ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.PGd
                            .BabelTowerLevelId),
                        t = e?.IsDifficult ?? !1;
                    this.GetItem(1)
                        ?.SetUIActive(t), this.GetItem(0)
                        ?.SetUIActive(!t), this.GetItem(4)
                        ?.SetUIActive(t), t && e?.BossTitleTexture && this.SetTextureByPath(e.BossTitleTexture,
                            this.GetTexture(3)), t && e?.BossNameText && LguiUtil_1.LguiUtil.SetLocalTextNew(
                            this.GetText(2), e.BossNameText), e?.DesText && LguiUtil_1.LguiUtil.SetLocalTextNew(
                            this.GetText(5), e.LevelDesText), this.tst(), this
                    .RefreshTeamRole() } GetSelectedRoleList() { return this.PGd?.RoleList ??
                [] } SetSelectedRoleList(e) { if (this.PGd) { var t = []; for (const i of e) 0 < i && t.push(i);
                        this.PGd.RoleList = t, this.$Q0(), this.RefreshTeamRole(), this.OnRoleTeamSelectComplete
                            ?.(this.PGd.RoleList) } } RefreshTeamRole() { if (this.PGd) { var t =
                            BabelTowerController_1.BabelTowerController.GetBabelTowerData()
                            .RoleLockData.get(this.PGd.BabelTowerLevelId) ?? [],
                            i = []; for (let e = 0; e < 3; e++) { var r = this.PGd.RoleList[e] ?? 0; if (0 ===
                                r) i.push(0);
                            else { if (0 < t.length) { var a = ConfigManager_1.ConfigManager.RoleConfig
                                        .GetRoleConfig(r)
                                        ?.WeaponType ?? 0; if (!t.includes(a)) { i.push(0); continue } } i.push(
                                    r) } } this.d8t.RefreshItem(i, this.PGd.InstanceId), this.$Sn(), this
                    .JxC() } } $Sn() { var e;
                    this.PGd && (e = ModelManager_1.ModelManager.BabelTowerModel.GetIfLevelTooLow(this.PGd
                            .InstanceId, this.PGd.RoleList), this.GetItem(9)
                        ?.SetUIActive(e)) } SetRoleDetailBtnVisible(e) { this.GetButton(11)
                        ?.RootUIComp.SetUIActive(e) } Otv() { var t = ModelManager_1.ModelManager
                        .PlayerInfoModel.GetPlayerGender(); for (let e = 0; e < this.PGd.RoleList
                        .length; e++) { var i = this.PGd.RoleList[e],
                            r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i)
                            ?.GetRoleId() ?? 0;
                        ModelManager_1.ModelManager.RoleModel.IsMainRole(r) && (i < RoleDefine_1
                                .ROBOT_DATA_MIN_ID && !ModelManager_1.ModelManager.RoleModel
                                .GetRoleInstanceById(r) && (this.PGd.RoleList[e] = 0), i > RoleDefine_1
                                .ROBOT_DATA_MIN_ID) && ConfigManager_1.ConfigManager.RoleConfig
                            .GetTrialRoleConfig(i)
                            ?.Gender !== t && (this.PGd.RoleList[e] = 0) } } $Q0() { if (this.PGd) { var t =
                            ModelManager_1.ModelManager.BabelTowerModel,
                            i = (t.ClearAllTeamRoleData(), this.PGd.RoleList); for (let e = 0; e < i
                            .length; e++) { var r, a = i[e];
                            0 !== a && (r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(a)
                                ?.GetRoleId() ?? a, t.AddAllTeamRoleData({ BelongTo: 0, RoleId: r,
                                    RoleIdEdit: a, TeamIndex: 0, TeamId: 0, PositionIndex: e })
                            ) } } } tst() { var e = this.PGd.BuffList,
                        t = 0 < e?.length ? e[0] : 0,
                        t = (this.xs_?.RefreshItem(this.PGd.BuffCount < 1, t), 1 < e?.length ? e[1] : 0);
                    this.Rs_?.RefreshItem(this.PGd.BuffCount < 2, t) } KQ0() { return !!this.PGd && this.PGd
                        .RoleList.some(e => 0 < e && ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(
                        e)) } JxC() { var e = this.KQ0();
                    this.GetButton(10)
                        ?.RootUIComp.SetUIActive(e) } zxC() { var e = new FormationRoleSkillBranchPopView_1
                        .RoleSkillBranchPopViewParams; return e.Load([this.PGd.RoleList.filter(e => 0 < e)]),
                    e } tav(e, t) { return e >= RoleDefine_1.ROBOT_DATA_MIN_ID ? this.iav() : [...new Set([...t,
                        ...ModelManager_1.ModelManager.RoleModel.GetRoleIdList()
                    ])] } iav() { var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(this.PGd
                            .InstanceId)
                        ?.FightFormationId,
                        t = []; for (const r of ConfigManager_1.ConfigManager.EditBattleTeamConfig
                            .GetFightFormationConfig(e)
                            ?.TrialRole ?? []) { var i = ConfigManager_1.ConfigManager.RoleConfig
                            .GetTrialRoleConfigByGroupId(r);
                        i && (i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i.Id)) && t.push(i
                            .GetDataId()) } return [...new Set(t)] } } exports.BabelTowerHardLevelRightItem =
    BabelTowerHardLevelRightItem;
//# sourceMappingURL=BabelTowerHardLevelRightItem.js.map
