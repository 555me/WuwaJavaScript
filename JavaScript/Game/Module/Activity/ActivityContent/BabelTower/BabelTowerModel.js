"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerModel = exports.BabelTowerPresetTeamData = void 0;
const CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
BabelTowerDifficultyByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/BabelTowerDifficultyByActivityId");
BabelTowerLevelById_1 = require("../../../../../Core/Define/ConfigQuery/BabelTowerLevelById");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
BabelTowerDefine_1 = require("./BabelTowerDefine");
class BabelTowerPresetTeamData
{
    constructor(e, t, r)
    {
        this.Nrf = 0;
        this.XQ0 = 0;
        this.Wke = [];
        this.Nrf = e;
        this.XQ0 = t;
        this.Wke = r
    }
    GetTeamId()
    {
        return this.Nrf
    }
    GetTeamIndex()
    {
        return this.XQ0
    }
    GetRoleIdList()
    {
        return this.Wke
    }
}
exports.BabelTowerPresetTeamData = BabelTowerPresetTeamData;
class BabelTowerModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.v_c = void 0;
        this.ItemCountMax = 0;
        this.DeTermSelectInfo = new Map;
        this.IsShowLeftTeamPanel = !1;
        this.DeTermSelectIndex = 0;
        this.ClearedDeTerms = new Set;
        this.LevelChoseHandle = 0;
        this.CurrentSelectLevel = 0;
        this.ns_ = new Map;
        this.xG_ = new Map;
        this.os_ = []
    }
    get CurrentChallengeInstData()
    {
        return this.v_c
    }
    SetTraceId(e)
    {
        this.v_c && (this.v_c.TraceId = e)
    }
    OnInit()
    {
        return this.ItemCountMax = CommonParamById_1.configCommonParamById.GetIntConfig("BabelTowerItemCountMax") ?? 0, !0
    }
    UpdateCurrentChallengeInstDataByNotify(e)
    {
        this.v_c || (this.v_c = new BabelTowerDefine_1.BabelTowerInstanceData);
        var t = e.NX_;
        this.v_c.LevelId = e.gG_;
        this.v_c.CurStarNum = e.Whc;
        this.v_c.UseReviveCount = e.zX_;
        this.v_c.RoleCd = t;
        this.v_c.BuffSelection = e.Dks;
        this.v_c.DeTermIdList = e.GX_, 0 < t && ModelManager_1.ModelManager.SceneTeamModel.UpdateChangeRoleCooldown(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBabelActivityInstInfoUpdate)
    }
    GetIfLevelTooLow(e, t)
    {
        let r = 0;
        a = 0;
        for (const o of t)
        {
            var i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(o);
            i = (i && (r += i.GetLevelData().GetLevel(), a++), ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o));
            i && (r += i.GetLevelData().GetLevel(), a++)
        }
        t = r / a;
        return t < this.GetRecommendLevel(e) && 0 != t
    }
    GetRecommendLevel(e)
    {
        return ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetRecommendLevel(e, ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel)
    }
    CalculateDifficultyConfigByStarNum(e, t)
    {
        var r = BabelTowerDifficultyByActivityId_1.configBabelTowerDifficultyByActivityId.GetConfigList(e);
        for (let e = r.length - 1; 0 <= e; e--)
        {
            var a = r[e];
            if (t >= a.StarNum) return a
        }
    }
    GetSelectedDeTermList()
    {
        var e, t;
        r = [];
        for ([e, t] of this.DeTermSelectInfo) 0 !== e && 2 === t.State && r.push(e);
        return r
    }
    GetCurrentDeTermStar()
    {
        let e = 0;
        for (var [t, r] of this.DeTermSelectInfo) 0 === t || 2 !== r.State && 3 !== r.State || (r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTerm(t), e += r.Star);
        return e
    }
    GetSelectedDeTermCount()
    {
        let e = 0;
        for (var [, t] of this.DeTermSelectInfo) 2 !== t.State && 3 !== t.State || e++;
        return e
    }
    GetDeTermSelectInfo(e)
    {
        return this.DeTermSelectInfo.get(e)
    }
    CoverStarNumToQualityId(e)
    {
        return e + 2
    }
    CheckInBattleBabelTower()
    {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e))) || 30 !== e.InstSubType)
    }
    CheckCanRevive()
    {
        var e;
        t = this.CurrentChallengeInstData;
        return !!t && (e = t.LevelId; e = BabelTowerLevelById_1.configBabelTowerLevelById.GetConfig(e).ReviveStar, t.CurStarNum >= e)
    }
    GetCurStarNum()
    {
        return this.CurrentChallengeInstData?.CurStarNum ?? 0
    }
    GetAllTeamRoleData(e)
    {
        return this.xG_.get(e)
    }
    AddAllTeamRoleData(e)
    {
        this.xG_.set(e.RoleIdEdit, e)
    }
    ClearAllTeamRoleData()
    {
        this.xG_.clear()
    }
    GetOtherTeamRoleData(e)
    {
        return this.ns_.get(e)
    }
    AddOtherTeamRoleData(e)
    {
        this.ns_.set(e.RoleIdEdit, e)
    }
    ClearOtherTeamRoleData()
    {
        this.ns_.clear()
    }
    GetPresetTeamList()
    {
        var t = [];
        for (let e = 1; e <= 10; e++)
        {
            var r;
            a = ModelManager_1.ModelManager.EditFormationModel.GetFormationData(e);
            a && 0 < (r = a.GetRoleIdList).length && r.some(e => 0 < e) && t.push(a)
        }
        return t
    }
    GetTeamTabList()
    {
        return this.os_.length || (this.os_.push(
        {
            TabType: 0,
            Title: BabelTowerDefine_1.babelTowerTextKey.RoleList
        }); this.os_.push(
        {
            TabType: 1,
            Title: BabelTowerDefine_1.babelTowerTextKey.UseTeam
        }));
        this.os_
    }
}
exports.BabelTowerModel = BabelTowerModel;
//# sourceMappingURL=BabelTowerModel.js.map
