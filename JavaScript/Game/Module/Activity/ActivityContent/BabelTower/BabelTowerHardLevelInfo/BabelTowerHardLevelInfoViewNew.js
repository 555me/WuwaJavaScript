"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerHardLevelInfoViewNew = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RoleDefine_1 = require("../../../../../Module/RoleUi/RoleDefine"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    BabelTowerHardLevelRightItem_1 = require("./BabelTowerHardLevelRightItem"),
    BabelTowerHardLevelRoleTeamPanel_1 = require("./BabelTowerHardLevelRoleTeamPanel"),
    BabelTowerHardLevelStarItem_1 = require("./BabelTowerHardLevelStarItem");
class BabelTowerHardLevelInfoViewNew extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.gKo = void 0, this.YGl = void 0, this.z50 = void 0, this
            .PGd = void 0, this.xtv = () => {
                this.GetItem(4)
                    ?.SetUIActive(!1), this.z50?.SetActive(!0), this.YGl?.SetRoleDetailBtnVisible(!0)
            }, this.VQ0 = e => {
                this.PGd && (this.PGd.RoleList = e), this.z50?.RefreshPanel(), this.YGl?.RefreshTeamRole(), this
                    .HQ0()
            }, this.jQ0 = () => {
                this.YGl?.RefreshTeamRole()
            }, this.fof = e => {
                this.YGl?.RefreshTeamRole()
            }, this.Btv = () => {
                this.GetItem(4)
                    ?.SetUIActive(!0), this.YGl?.SetRoleDetailBtnVisible(!1)
            }, this.Ylo = () => {
                var t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
                    i = ModelManager_1.ModelManager.RoleModel;
                let s = !1;
                for (let e = 0; e < this.PGd.RoleList.length; e++) {
                    var a = this.PGd.RoleList[e],
                        h = i.GetRoleDataById(a)
                        ?.GetRoleId() ?? 0;
                    i.IsMainRole(h) && (a < RoleDefine_1.ROBOT_DATA_MIN_ID || ConfigManager_1.ConfigManager
                        .RoleConfig.GetTrialRoleConfig(a)
                        ?.Gender !== t) && (s = !0, this.PGd.RoleList[e] = 0)
                }
                if (s) {
                    var e = [];
                    for (const r of this.PGd.RoleList) 0 !== r && e.push(r);
                    this.PGd.RoleList = e
                }
            }, this.xnv = e => {
                if (this.PGd)
                    for (const t of this.PGd.RoleList)
                        if (0 !== t)
                            if ((ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t)
                                    ?.GetRoleId() ?? t) === e) {
                                this.YGl?.RefreshTeamRole();
                                break
                            }
            }, this.qSc = () => {
                UiManager_1.UiManager.OpenView("BabelTowerQuestView")
            }, this.wcg = () => {
                this.PGd && UiManager_1.UiManager.OpenView("BabelTowerRankView", this.PGd.BabelTowerLevelId)
            }, this.ISC = () => {
                var e;
                this.PGd && (e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this
                    .PGd.BabelTowerLevelId)) && (ModelManager_1.ModelManager.InstanceDungeonEntranceModel
                    .SelectInstanceId = e.InstId, e = {
                        InstanceId: e.InstId,
                        InfoType: void 0
                    }, UiManager_1.UiManager.OpenView("InstanceDungeonMonsterPreView", e))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.qSc],
            [7, this.wcg]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.xnv), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this.xnv)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.xnv), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this.xnv)
    }
    OnAfterHide() {
        this.PGd && this.YGl?.RefreshTeamRole()
    }
    async OnBeforeStartAsync() {
        await this.U3e(), await this.ktv(), await this.Gtv(), await this.qtv()
    }
    async U3e() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner()), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        })
    }
    async ktv() {
        this.z50 = new BabelTowerHardLevelRoleTeamPanel_1.BabelTowerHardLevelRoleTeamPanel, await this.z50
            .CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner()), this.z50.SetActive(!1), this.z50.OnRefreshCallBack = this.jQ0, this.z50
            .OnTeamSelectComplete = this.VQ0, this.z50.OnSelectModeChange = this.fof, this.z50.OnPanelClose =
            this.Btv, this.YGl?.SetRoleDetailBtnVisible(!1)
    }
    async Gtv() {
        this.gKo = new BabelTowerHardLevelStarItem_1.BabelTowerHardLevelStarItem, await this.gKo
            .CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.gKo.SetLookBtnClickCallback(this.ISC)
    }
    async qtv() {
        this.YGl = new BabelTowerHardLevelRightItem_1.BabelTowerHardLevelRightItem, await this.YGl
            .CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner()), this.YGl.OnClickBattleTeamCallBack = this.xtv
    }
    OnBeforeShow() {
        var e;
        this.PGd = this.OpenParam, this.PGd && (this.Otv(), this.e60(), this.ch_(), this.YGl?.SetLevelInfo(this
                .PGd), this.YGl?.RefreshTeamRole(), this.z50?.SetLevelInfo(this.PGd), e = !ConfigManager_1
            .ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.PGd.BabelTowerLevelId)
            ?.IsDifficult, this.GetButton(7)
            ?.RootUIComp.SetUIActive(!e))
    }
    Otv() {
        var t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        for (let e = 0; e < this.PGd.RoleList.length; e++) {
            var i = this.PGd.RoleList[e],
                s = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i)
                ?.GetRoleId() ?? 0;
            ModelManager_1.ModelManager.RoleModel.IsMainRole(s) && (i < RoleDefine_1.ROBOT_DATA_MIN_ID && !
                    ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(s) && (this.PGd.RoleList[e] = 0),
                    i > RoleDefine_1.ROBOT_DATA_MIN_ID) && ConfigManager_1.ConfigManager.RoleConfig
                .GetTrialRoleConfig(i)
                ?.Gender !== t && (this.PGd.RoleList[e] = 0)
        }
    }
    HQ0() {
        this.z50?.SetActive(!1), this.GetItem(4)
            ?.SetUIActive(!0)
    }
    e60() {
        var e, t;
        this.PGd && (t = (e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.PGd
                .BabelTowerLevelId))
            ?.IsDifficult ?? !1, this.GetTexture(2)
            ?.SetUIActive(t), this.GetTexture(3)
            ?.SetUIActive(t), t && e?.BossTexture && this.SetTextureByPath(e.BossTexture, this.GetTexture(
                3)), this.lqe?.SetTitleLocalText(t ? "BabelSelect_boss" : "BabelSelect_xiaoguai"))
    }
    ch_() {
        var e, t;
        this.gKo && this.PGd && (this.gKo.RefreshStar(this.PGd.StarNumber), e = ConfigManager_1.ConfigManager
            .BabelTowerConfig.GetBabelTowerLevelConfig(this.PGd.BabelTowerLevelId)) && ((t = ModelManager_1
            .ModelManager.BabelTowerModel.CalculateDifficultyConfigByStarNum(e.ActivityId, this.PGd
                .StarNumber)) && (this.gKo.SetDifficultyBg(t.TextBgColor), this.gKo.SetDifficultyText(t
            .DifficultyTextKey)), this.gKo.SetDeBuffNum(ModelManager_1.ModelManager.BabelTowerModel
            .GetSelectedDeTermCount()), this.gKo.SetNameText(e.NameText))
    }
}
exports.BabelTowerHardLevelInfoViewNew = BabelTowerHardLevelInfoViewNew;
//# sourceMappingURL=BabelTowerHardLevelInfoViewNew.js.map
