"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeConfig = void 0;
const MatchThreeBoardByBoardId_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeBoardByBoardId");
MatchThreeCommentAll_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeCommentAll");
MatchThreeComponentById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeComponentById");
MatchThreeEliminateById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeEliminateById");
MatchThreeEnviromentById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeEnviromentById");
MatchThreeFillRulesById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeFillRulesById");
MatchThreeGameplayById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeGameplayById");
MatchThreeGoalById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeGoalById");
MatchThreePieceById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreePieceById");
MatchThreeRoleById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeRoleById");
MatchThreeSkillById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeSkillById");
MatchThreeGameplayDefine_1 = require("./MatchThreeGameplayDefine");
class MatchThreeConfig
{
    constructor()
    {
        this.zpM = void 0
    }
    static GetPieceConfig(e)
    {
        return MatchThreePieceById_1.configMatchThreePieceById.GetConfig(e)
    }
    static GetEliminateConfig(e)
    {
        return MatchThreeEliminateById_1.configMatchThreeEliminateById.GetConfig(e)
    }
    static GetComponentConfig(e)
    {
        return MatchThreeComponentById_1.configMatchThreeComponentById.GetConfig(e)
    }
    static GetGameplayConfig(e)
    {
        return MatchThreeGameplayById_1.configMatchThreeGameplayById.GetConfig(e)
    }
    static GetGoalConfig(e)
    {
        return MatchThreeGoalById_1.configMatchThreeGoalById.GetConfig(e)
    }
    static GetEnviromentConfig(e)
    {
        return MatchThreeEnviromentById_1.configMatchThreeEnviromentById.GetConfig(e)
    }
    static GetRoleConfig(e)
    {
        return MatchThreeRoleById_1.configMatchThreeRoleById.GetConfig(e)
    }
    static GetSkillConfig(e)
    {
        return MatchThreeSkillById_1.configMatchThreeSkillById.GetConfig(e)
    }
    static GetBoardConfigList(e)
    {
        return MatchThreeBoardByBoardId_1.configMatchThreeBoardByBoardId.GetConfigList(e)
    }
    static GetFillRulesConfig(e)
    {
        return MatchThreeFillRulesById_1.configMatchThreeFillRulesById.GetConfig(e)
    }
    static GetCommentConfig(e)
    {
        return this.GetCommentConfigWithGrade(e)[0]
    }
    static GetCommentConfigWithGrade(r)
    {
        var t = this.Me.JpM();
        if (0 === t.length) return [void 0, 0];
        for (let e = t.length - 1; 0 <= e; e--)
            if (t[e].Count <= r) return [t[e], e + 1];
        return [t[0], 1]
    }
    static get ScoreGradeCount()
    {
        return this.Me.JpM().length
    }
    static ClearCache()
    {
        this.Me.zpM = void 0
    }
    JpM()
    {
        if (!this.zpM)
        {
            var e = MatchThreeCommentAll_1.configMatchThreeCommentAll.GetConfigList();
            if (!e) return [];
            this.zpM = e.map(e => new MatchThreeGameplayDefine_1.ScoreComment(e.Count, e.Color1, e.Color2, e.Icon))
        }
        return this.zpM
    }
}(exports.MatchThreeConfig = MatchThreeConfig).Me = new MatchThreeConfig;
//# sourceMappingURL=MatchThreeConfig.js.map
