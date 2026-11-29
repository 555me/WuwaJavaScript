"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlConfig = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
DangoBrawlActivityByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlActivityByActivityId");
DangoBrawlBuffAll_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlBuffAll");
DangoBrawlBuffById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlBuffById");
DangoBrawlChallengeById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlChallengeById");
DangoBrawlDamageShowById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlDamageShowById");
DangoBrawlEffectById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlEffectById");
DangoBrawlItemAll_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlItemAll");
DangoBrawlItemById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlItemById");
DangoBrawlItemComposeAll_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlItemComposeAll");
DangoBrawlItemComposeById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlItemComposeById");
DangoBrawlItemQualityById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlItemQualityById");
DangoBrawlItemSubTypeById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlItemSubTypeById");
DangoBrawlItemTypeById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlItemTypeById");
DangoBrawlLevelById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlLevelById");
DangoBrawlObjectTemplateById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlObjectTemplateById");
DangoBrawlOccupationAll_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlOccupationAll");
DangoBrawlOccupationById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlOccupationById");
DangoBrawlOccupationTagById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlOccupationTagById");
DangoBrawlOpponentById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlOpponentById");
DangoBrawlPassiveSkillById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlPassiveSkillById");
DangoBrawlRewardById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlRewardById");
DangoBrawlRewardTabAll_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlRewardTabAll");
DangoBrawlRewardTabById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlRewardTabById");
DangoBrawlRoleByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlRoleByActivityId");
DangoBrawlRoleById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlRoleById");
DangoBrawlRoundById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlRoundById");
DangoBrawlScoreRewardAll_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlScoreRewardAll");
DangoBrawlScoreRewardById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlScoreRewardById");
DangoBrawlShopEvtById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlShopEvtById");
DangoBrawlShopRefreshById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlShopRefreshById");
DangoBrawlSkillById_1 = require("../../../../../Core/Define/ConfigQuery/DangoBrawlSkillById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
DangoBrawlDefine_1 = require("./DangoBrawlDefine");
DangoBrawlInterface_1 = require("./DangoBrawlInterface");
class DangoBrawlConfig extends ConfigBase_1.ConfigBase
{
    constructor()
    {
        super(...arguments);
        this.sTp = new Map;
        this.Kav = new Map;
        this.xeM = void 0
    }
    OnClear()
    {
        return this.sTp.clear();
        this.Kav.clear(), !(this.xeM = void 0)
    }
    GetLevelConfig(e)
    {
        var a = this.sTp.get(e);
        return void 0 !== a ? a : void 0 !== (a = DangoBrawlLevelById_1.configDangoBrawlLevelById.GetConfig(e)) ? (a = {
            Id: a.Id,
            Type: "dangoBrawl",
            ItemList: DangoBrawlConfig.keM(a.ItemList)
        }; this.sTp.set(e, a), a) : void(Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "[GetLevel] : DangoBrawlLevel数据无效", ["levelId", e]))
    }
    GetTemplateConfigById(e)
    {
        var a = this.Kav.get(e);
        return void 0 !== a ? a : void 0 !== (a = DangoBrawlObjectTemplateById_1.configDangoBrawlObjectTemplateById.GetConfig(e)) ? (a = {
            Id: a.Id,
            SubType: a.SubType || "Bag",
            DataId: a.DataId,
            LinkCenterOffset: a.LinkCenterOffset ? JSON.parse(a.LinkCenterOffset) : void 0,
            ShapeCells: DangoBrawlConfig.keM(a.ShapeCells),
            StarCells: DangoBrawlConfig.keM(a.StarCells)
        }; this.Kav.set(e, a), a) : void(Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "[GetTemplate] : DangoBrawlTemplate数据无效", ["templateId", e]))
    }
    static keM(e)
    {
        if (!e) return [];
        try
        {
            return JSON.parse(e)
        }
        catch
        {
            return []
        }
    }
    GetActivityConfigById(e)
    {
        var a = DangoBrawlActivityByActivityId_1.configDangoBrawlActivityByActivityId.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "DangoBrawlActivity数据无效", ["activityId", e]), a
    }
    GetPanelSizeById(e)
    {
        var a = Object.assign(new DangoBrawlInterface_1.DangoBrawlGridSize,
        {
            Width: DangoBrawlDefine_1.DangoBrawlConst.DefaultGridWeight,
            Height: DangoBrawlDefine_1.DangoBrawlConst.DefaultGridHeight
        });
        e = this.GetActivityConfigById(e);
        return void 0 !== e && (a.Width = e.DangoBrawlGridSize[0]; a.Height = e.DangoBrawlGridSize[1]), a
    }
    GetDangoBrawlItemById(e)
    {
        var a = DangoBrawlItemById_1.configDangoBrawlItemById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "DangoBrawlItem数据无效", ["itemId", e]), a
    }
    GetBenchAreaSizeByActivityId(e)
    {
        return 4
    }
    GetDangoBrawlChallengeById(e)
    {
        var a = DangoBrawlChallengeById_1.configDangoBrawlChallengeById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "DangoBrawlChallenge数据无效", ["challengeId", e]), a
    }
    GetDangoBrawlShopRefreshById(e)
    {
        var a = DangoBrawlShopRefreshById_1.configDangoBrawlShopRefreshById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "DangoBrawlShopRefresh数据无效", ["shopRefreshId", e]), a
    }
    GetBuffConfigList()
    {
        var e = DangoBrawlBuffAll_1.configDangoBrawlBuffAll.GetConfigList();
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlItem表无效"), []) : [...e]
    }
    GetBuffConfigById(e)
    {
        var a = DangoBrawlBuffById_1.configDangoBrawlBuffById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlBuff数据无效", ["Id", e]), a
    }
    GetChallengeConfigById(e)
    {
        var a = DangoBrawlChallengeById_1.configDangoBrawlChallengeById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlChallenge数据无效", ["Id", e]), a
    }
    GetEffectConfigById(e)
    {
        var a = DangoBrawlEffectById_1.configDangoBrawlEffectById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlEffect数据无效", ["Id", e]), a
    }
    GetItemTypeConfigById(e)
    {
        var a = DangoBrawlItemTypeById_1.configDangoBrawlItemTypeById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlItemType数据无效", ["Id", e]), a
    }
    GetItemSubTypeConfigById(e)
    {
        var a = DangoBrawlItemSubTypeById_1.configDangoBrawlItemSubTypeById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlItemSubType数据无效", ["Id", e]), a
    }
    GetItemConfigList()
    {
        var e = DangoBrawlItemAll_1.configDangoBrawlItemAll.GetConfigList();
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlItem表无效"), []) : [...e]
    }
    GetItemConfigById(e)
    {
        var a = DangoBrawlItemById_1.configDangoBrawlItemById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlItem数据无效", ["Id", e]), a
    }
    GetItemConfigTypeById(e)
    {
        var a = this.GetItemConfigById(e);
        return void 0 === a ? (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlItem数据无效", ["Id", e]), DangoBrawlDefine_1.EDangoBrawlItemType.Bag) : a.Type
    }
    GetItemQualityConfigById(e)
    {
        var a = DangoBrawlItemQualityById_1.configDangoBrawlItemQualityById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlItemQuality数据无效", ["Id", e]), a
    }
    GetTagConfigById(e)
    {
        var a = DangoBrawlOccupationTagById_1.configDangoBrawlOccupationTagById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlOccupationTag数据无效", ["Id", e]), a
    }
    GetOccupationConfigList()
    {
        var e = DangoBrawlOccupationAll_1.configDangoBrawlOccupationAll.GetConfigList();
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlOccupation表无效"), []) : [...e]
    }
    GetOccupationConfigById(e)
    {
        var a = DangoBrawlOccupationById_1.configDangoBrawlOccupationById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlOccupation数据无效", ["Id", e]), a
    }
    GetOpponentConfigById(e)
    {
        var a = DangoBrawlOpponentById_1.configDangoBrawlOpponentById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlOpponent数据无效", ["Id", e]), a
    }
    GetPassiveSkillConfigById(e)
    {
        var a = DangoBrawlPassiveSkillById_1.configDangoBrawlPassiveSkillById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlPassiveSkill数据无效", ["Id", e]), a
    }
    GetRewardConfigById(e)
    {
        var a = DangoBrawlRewardById_1.configDangoBrawlRewardById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlReward表无效id", ["id", e]), a
    }
    GetAllDangoBrawlScoreAwardConfig()
    {
        var e = DangoBrawlScoreRewardAll_1.configDangoBrawlScoreRewardAll.GetConfigList();
        return void 0 !== e ? [...e] : (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlScoreReward表无效"), [])
    }
    GetScoreRewardConfigById(e)
    {
        var a = DangoBrawlScoreRewardById_1.configDangoBrawlScoreRewardById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlScoreReward数据无效", ["Id", e]), a
    }
    GetRewardTabConfigById(e)
    {
        var a = DangoBrawlRewardTabById_1.configDangoBrawlRewardTabById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlRewardTab数据无效", ["Id", e]), a
    }
    GetRewardTabConfigList()
    {
        var e = DangoBrawlRewardTabAll_1.configDangoBrawlRewardTabAll.GetConfigList();
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlRewardTab表无效"), []) : [...e]
    }
    GetRoleConfigList(e)
    {
        e = DangoBrawlRoleByActivityId_1.configDangoBrawlRoleByActivityId.GetConfigList(e);
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlRole表无效"), []) : [...e]
    }
    GetRoleConfigById(e)
    {
        var a = DangoBrawlRoleById_1.configDangoBrawlRoleById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlRole数据无效", ["Id", e]), a
    }
    GetHitDAInterval()
    {
        return this.xeM ??= CommonParamById_1.configCommonParamById.GetIntConfig("DangoBrawlHitDAInterval") ?? 500;
        this.xeM
    }
    GetRoundConfigById(e)
    {
        var a = DangoBrawlRoundById_1.configDangoBrawlRoundById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlRound数据无效", ["Id", e]), a
    }
    GetShopEvtConfigById(e)
    {
        var a = DangoBrawlShopEvtById_1.configDangoBrawlShopEvtById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlShopEvt数据无效", ["Id", e]), a
    }
    GetShopRefreshConfigById(e)
    {
        var a = DangoBrawlShopRefreshById_1.configDangoBrawlShopRefreshById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlShopRefresh数据无效", ["Id", e]), a
    }
    GetSkillConfigById(e)
    {
        var a = DangoBrawlSkillById_1.configDangoBrawlSkillById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlSkill数据无效", ["Id", e]), a
    }
    GetDangoBrawlAllCompose()
    {
        return DangoBrawlItemComposeAll_1.configDangoBrawlItemComposeAll.GetConfigList()
    }
    GetDangoBrawlItemComposeById(e)
    {
        var a = DangoBrawlItemComposeById_1.configDangoBrawlItemComposeById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "DangoBrawlItemCompose数据无效", ["Id", e]), a
    }
    GetDangoJumpHeight()
    {
        let e = 30;
        var a = CommonParamById_1.configCommonParamById.GetIntConfig("DangoBrawlMontageJumpHeight");
        return e = void 0 !== a ? a / 10 : e
    }
    GetMontageSpaceTime()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("DangoBrawlMontageSpaceTime") ?? 500
    }
    GetHpTweenTime()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("DangoBrawlHpBarTweenAllTime") ?? 0
    }
    GetHpTweenDelay()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("DangoBrawlHpBarAnimDelay") ?? 500
    }
    GetShieldAnimDelay()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("DangoBrawlShieldAnimDelay") ?? 500
    }
    GetHpChangeColor(e)
    {
        return this.GetActivityConfigById(e)?.HpChangeColor ?? 25
    }
    GetDamageShowConfig(e)
    {
        var a = DangoBrawlDamageShowById_1.configDangoBrawlDamageShowById.GetConfig(e);
        return void 0 === a && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "DangoBrawlDamageShow数据无效", ["Id", e]), a
    }
}
exports.DangoBrawlConfig = DangoBrawlConfig;
//# sourceMappingURL=DangoBrawlConfig.js.map
