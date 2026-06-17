"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeStrongholdData = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
FlagChallengeUtils_1 = require("../FlagChallengeUtils");
class FlagChallengeStrongholdData
{

    constructor(e)
    {

        this.Id = void 0;
        this.StrongholdConfig = void 0;
        this.OaC = !1;
        this.Id = e;
        this.StrongholdConfig = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetStrongholdConfig(e)
    }
    get IsPass()
    {

        return this.OaC
    }
    Refresh(e)
    {

        this.OaC = e.JX_
    }
    GetType()
    {

        return this.StrongholdConfig.Type
    }
    IsBossStronghold()
    {

        return 2 === this.GetType()
    }
    GetUiRelativePos()
    {

        var e = this.StrongholdConfig.UiRelativePos;
        return new UE.Vector(e[0], e[1], 0)
    }
    GetIndex()
    {

        return this.StrongholdConfig.Index
    }
    GetMapFlagChallengeLvItemData()
    {

        var e = this.StrongholdConfig.MonsterLevel;
        a = FlagChallengeUtils_1.FlagChallengeUtils.GetStrongholdActivityId(this.Id);
        let r = "";
        t = "";
        switch (ModelManager_1.ModelManager.FlagChallengeModel.GetLevelDiffType(a, e))
        {

            case 0:
                r = "#494A4AFF";
                t = "#A1A0A0FF";
                break;
            case 1:
                r = "#5C4421FF";
                t = "#B09A58FF";
                break;
            case 2:
                r = "#6A3838FF";
                t = "#C38484FF"
        }
        return {

            TitleId: "Morale_32_MapIcon_EnemyLv_Title",
            Lv: e,
            LvColor: r,
            BgColor: t
        }
    }
    IsLowLevel()
    {

        var e, a;
        return !this.OaC && (e = ModelManager_1.ModelManager.FlagChallengeModel; a = FlagChallengeUtils_1.FlagChallengeUtils.GetStrongholdActivityId(this.Id), !e.IsReachTargetLevel(a; this.StrongholdConfig.RecommendLevel)) && e.GetTotalLevel(a) < e.GetMaxLevel(a)
    }
    GetMarkId()
    {

        return this.StrongholdConfig.MarkId
    }
    CanTeleport()
    {

        var e = this.GetMarkId();
        return !!e && (e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e), !!(e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.EntityConfigId))) && 2 === e.Entity?.GetComponent(146)?.State
    }
    IsUnlocked()
    {

        return ModelManager_1.ModelManager.FlagChallengeModel.IsTeleportUnlock(this.GetMarkId())
    }
}
exports.FlagChallengeStrongholdData = FlagChallengeStrongholdData;
//# sourceMappingURL=FlagChallengeStrongholdData.js.map
