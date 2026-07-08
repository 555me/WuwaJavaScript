"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerHardLevelRightItem = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../Ui/UiManager");
RoleDefine_1 = require("../../../../RoleUi/RoleDefine");
FormationRoleSkillBranchPopView_1 = require("../../../../RoleUi/RoleSkill/FormationRoleSkillBranchPopView");
LguiUtil_1 = require("../../../../Util/LguiUtil");
BabelTowerController_1 = require("../BabelTowerController");
BabelTowerDefine_1 = require("../BabelTowerDefine");
BabelTowerLevelBuffItem_1 = require("../BabelTowerLevelBuffItem");
BabelTowerTeamItem_1 = require("../BabelTowerTeamItem");
class BabelTowerHardLevelRightItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnClickBattleTeamCallBack = void 0;
        this.xs_ = void 0;
        this.Rs_ = void 0;
        this.d8t = void 0;
        this.PGd = void 0;
        this.o_c = e =>
        {
            var i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.PGd.BabelTowerLevelId);
            t = i.IsDifficult;
            r = i.OptionalBabelBuff;
            s = [];
            a = BabelTowerController_1.BabelTowerController.GetBabelTowerData();
            for (const o of r)
            {
                let e = 0;
                t && (a.GetBuffIsLock(o) ? e = 1 : 0 < (l = a.GetBuffIsUse(o)) && l !== this.PGd.BabelTowerLevelId && (e = 2));
                var l = {
                    Id: o,
                    State: e,
                    LevelId: this.PGd?.BabelTowerLevelId,
                    IsRecommend: i.RecommendBuff.includes(o)
                };
                s.push(l)
            }
            r = {
                LevelId: this.PGd.BabelTowerLevelId,
                CurrentSelectBuffList: [...this.PGd.BuffList],
                ShowBuffId: e,
                MaxSelectBuffCount: i.OptionalBabelBuffNum,
                AllBuffList: s,
                OnConfirmCallBack: this.Woc
            };
            UiManager_1.UiManager.OpenView("BabelTowerBuffSelectView", r)
        };
        this.Woc = e =>
        {
            this.PGd.BuffList = e;
            this.tst()
        };
        this.Mfm = () =>
        {
            this.OnClickBattleTeamCallBack?.()
        };
        this.tPu = () =>
        {
            BabelTowerController_1.BabelTowerController.BabelTowerStartRequest(this.PGd.InstanceId; this.PGd.RoleList; this.PGd.BabelTowerLevelId; this.PGd.BuffList, BabelTowerController_1.BabelTowerController.BuildSkillBranchListFromRoleList(this.PGd.RoleList))
        };
        this.Ntv = () =>
        {
            var e = this.PGd?.RoleList.filter(e => 0 < e) ?? [];
            i = e[e.length - 1] ?? 0;
            e = this.JSv(i, e);
            ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainViewByParam(
            {
                AgentType: 0,
                SelectRoleId: i,
                RoleIdList: e,
                TeamPositionType: 1,
                Source: 2
            })
        };
        this.vUv = () =>
        {
            var e = new FormationRoleSkillBranchPopView_1.RoleSkillBranchPopViewParams;
            e.Load([this.PGd?.RoleList ?? []]), UiManager_1.UiManager.OpenView("RoleSkillBranchPopView", e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UITexture], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIButtonComponent], [12, UE.UIButtonComponent]];
        this.BtnBindInfo = [[12;
this.tPu], [11;
this.Ntv], [10;
this.vUv]]
    }
    async OnBeforeStartAsync()
    {
        await this.Vtv(), await this.gzg()
    }
    async Vtv()
    {
        this.xs_ = new BabelTowerLevelBuffItem_1.BabelTowerLevelBuffItem, await this.xs_.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
        this.xs_.OnClickBtnCallBack = this.o_c;
        this.Rs_ = new BabelTowerLevelBuffItem_1.BabelTowerLevelBuffItem, await this.Rs_.CreateThenShowByActorAsync(this.GetItem(7).GetOwner());
        this.Rs_.OnClickBtnCallBack = this.o_c
    }
    async gzg()
    {
        this.d8t = new BabelTowerTeamItem_1.BabelTowerTeamItem;
        this.d8t.OnClickBtnCallBack = this.Mfm, await this.d8t.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())
    }
    SetLevelInfo(e)
    {
        this.PGd = e;
        var e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.PGd.BabelTowerLevelId);
        i = e?.IsDifficult ?? !1;
        this.GetItem(1)?.SetUIActive(i);
        this.GetItem(0)?.SetUIActive(!i);
        this.GetItem(4)?.SetUIActive(i), i && e?.BossTitleTexture && this.SetTextureByPath(e.BossTitleTexture; this.GetTexture(3)), i && e?.BossNameText && !StringUtils_1.StringUtils.IsBlank(e?.BossNameText) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.BossNameText), e?.LevelDesText && !StringUtils_1.StringUtils.IsBlank(e?.LevelDesText) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e.LevelDesText);
        this.tst();
        this.RefreshTeamRole()
    }
    RefreshTeamRole()
    {
        if (this.PGd)
        {
            var i = this.PGd.RoleList;
            t = [];
            for (let e = 0; e < BabelTowerDefine_1.BABEL_TOWER_TEAM_ROLE_SLOT_COUNT; e++)
            {
                var r = e < i.length ? i[e] : 0;
                t.push(r)
            }
            this.d8t.RefreshItem(t; this.PGd.InstanceId);
            this.$Sn();
            var e = BabelTowerController_1.BabelTowerController.BuildSkillBranchListFromRoleList(i).some(e => 0 < e);
            this.GetButton(10).RootUIComp.SetUIActive(e)
        }
    }
    $Sn()
    {
        var e;
        this.PGd && (e = ModelManager_1.ModelManager.BabelTowerModel.GetIfLevelTooLow(this.PGd.InstanceId; this.PGd.RoleList); this.GetItem(9)?.SetUIActive(e))
    }
    SetRoleDetailBtnVisible(e)
    {
        this.GetButton(11)?.RootUIComp.SetUIActive(e)
    }
    RefreshSkillBranchIcon()
    {
        this.d8t?.RefreshSkillBranchIcon()
    }
    tst()
    {
        var e = this.PGd.BuffList;
        i = 0 < e?.length ? e[0] : 0;
        i = (this.xs_?.RefreshItem(this.PGd.BuffCount < 1, i), 1 < e?.length ? e[1] : 0);
        this.Rs_?.RefreshItem(this.PGd.BuffCount < 2, i)
    }
    JSv(e, i)
    {
        return e >= RoleDefine_1.ROBOT_DATA_MIN_ID ? this.ZSv() : [...new Set([...i, ...ModelManager_1.ModelManager.RoleModel.GetRoleIdList()])]
    }
    ZSv()
    {
        var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(this.PGd.InstanceId)?.FightFormationId;
        i = [];
        for (const r of ConfigManager_1.ConfigManager.EditBattleTeamConfig.GetFightFormationConfig(e)?.TrialRole ?? [])
        {
            var t = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(r);
            t && (t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t.Id)) && i.push(t.GetDataId())
        }
        return [...new Set(i)]
    }
}
exports.BabelTowerHardLevelRightItem = BabelTowerHardLevelRightItem;
//# sourceMappingURL=BabelTowerHardLevelRightItem.js.map
