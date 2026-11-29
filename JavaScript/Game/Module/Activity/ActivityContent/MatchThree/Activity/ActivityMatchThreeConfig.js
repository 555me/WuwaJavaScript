"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityMatchThreeConfig = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
MatchThreeEnviromentById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeEnviromentById");
MatchThreeGameplayById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeGameplayById");
MatchThreeGoalById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeGoalById");
MatchThreeLevelById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeLevelById");
MatchThreeRoleAll_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeRoleAll");
MatchThreeRoleById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeRoleById");
MatchThreeSkillById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeSkillById");
MatchThreeTileDefineById_1 = require("../../../../../../Core/Define/ConfigQuery/MatchThreeTileDefineById");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
MatchThreeDefine_1 = require("../MatchThreeDefine");
MatchThreeChapterSelectData_1 = require("./MatchThreeChapterSelectData");
MatchThreeViewModel_1 = require("./MatchThreeViewModel");
class ActivityMatchThreeConfig
{
    static GetLevelConfig(e)
    {
        var t;
        if (!(e <= 0)) return (t = MatchThreeLevelById_1.configMatchThreeLevelById.GetConfig(e)) || Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 38, "三消找不到对应关卡配置", ["levelId", e]), t
    }
    static GetGoalConfig(e)
    {
        return 0 < e ? MatchThreeGoalById_1.configMatchThreeGoalById.GetConfig(e) : void 0
    }
    static GetRoleConfig(e)
    {
        var t;
        if (!(e <= 0)) return (t = MatchThreeRoleById_1.configMatchThreeRoleById.GetConfig(e)) || Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 38, "三消找不到对应角色配置", ["roleId", e]), t
    }
    static GetSkillConfig(e)
    {
        var t;
        if (!(e <= 0)) return (t = MatchThreeSkillById_1.configMatchThreeSkillById.GetConfig(e)) || Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 38, "三消找不到对应技能配置", ["skillId", e]), t
    }
    static GetGameplayConfig(e)
    {
        return 0 < e ? MatchThreeGameplayById_1.configMatchThreeGameplayById.GetConfig(e) : void 0
    }
    static GetEnviromentConfig(e)
    {
        return 0 < e ? MatchThreeEnviromentById_1.configMatchThreeEnviromentById.GetConfig(e) : void 0
    }
    static GetTileDefineConfig(e)
    {
        return 0 < e ? MatchThreeTileDefineById_1.configMatchThreeTileDefineById.GetConfig(e) : void 0
    }
    static GetLevelTitleTextId(e)
    {
        return this.GetLevelConfig(e)?.Title || void 0
    }
    static GetAllRoleConfigs()
    {
        return [...MatchThreeRoleAll_1.configMatchThreeRoleAll.GetConfigList() ?? []].sort((e, t) => e.Id - t.Id)
    }
    static ResolveDisplayText(e)
    {
        return e ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? e : ""
    }
    static BuildLevelDetailTitle(e)
    {
        var t;
        r = this.ResolveLevelTitle(e);
        return e.EndLess ? r : (e = this.ResolveDisplayText(0 === e.Difficulty ? MatchThreeDefine_1.DIFFICULTY_NORMAL_TEXT_ID : MatchThreeDefine_1.DIFFICULTY_HARD_TEXT_ID), r && e ? (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(MatchThreeDefine_1.LEVEL_DETAIL_TITLE_TEXT_ID) ?? "", StringUtils_1.StringUtils.Format(t, r, e)) : r || e)
    }
    static GetReportDifficulty(e)
    {
        e = this.GetLevelConfig(e);
        return e ? e.EndLess ? 3 : 0 === e.Difficulty ? 1 : 2 : 1
    }
    static ResolveLevelTitle(e)
    {
        return e.Title ? this.ResolveDisplayText(e.Title) : ""
    }
    static GetLevelEnvironmentDescTextId(e)
    {
        return this.GetGameplayConfig(e)?.EnvironmentDesc || void 0
    }
    static HasLevelEnvironments(e)
    {
        e = this.GetGameplayConfig(e);
        return !!e && 0 < e.Enviroments.size
    }
    static GetGoalPieceDisplayName(e)
    {
        e = 2 === e.CondType ? MatchThreeDefine_1.STAGE_GOAL_PIECE_BOTTLE_TEXT_ID : 3 === e.CondType ? MatchThreeDefine_1.STAGE_GOAL_PIECE_HOURGLASS_TEXT_ID : void 0;
        return this.ResolveDisplayText(e)
    }
    static BuildPopupInfoParams(t; r = 0; e = !0; i = 0; a = 0)
    {
        var h = new MatchThreeViewModel_1.MatchThreePopupInfoViewParams;
        t = this.GetGameplayConfig(t);
        if (t)
        {
            if (e)
            {
                var o = new Set;
                let e = 0;
                for (const s of this.GetAllRoleConfigs()) s.SpecialTile <= 0 || (o.add(s.SpecialTile); s.Id === r && (e = s.SpecialTile));
                var n = new Set;
                for (const T of t.SpecialTiles) o.has(T) && T !== e || this.vfM(h, T, n);
                0 < e && this.vfM(h, e, n), h.TileList.sort((e, t) => e.SortId - t.SortId || e.Id - t.Id)
            }
            for (const f of t.Enviroments)
            {
                var l;
                c = this.GetEnviromentConfig(f[1]);
                c && ((l = new MatchThreeViewModel_1.MatchThreeInfoItemData).Id = c.Id; l.SortId = c.SortId; l.Name = c.Name ?? ""; l.Desc = c.Description ?? ""; l.AddDesc = c.Comment ?? "", h.EnvList.push(l))
            }
            h.EnvList.sort((e, t) => e.SortId - t.SortId || e.Id - t.Id), 0 < i && (h.FocusTileIndex = h.TileList.findIndex(e => e.Id === i)), 0 < a && (h.FocusEnvIndex = h.EnvList.findIndex(e => e.Id === a))
        }
        return h
    }
    static vfM(e, t, r)
    {
        var i;
        t <= 0 || r.has(t) || (r.add(t), (r = this.GetTileDefineConfig(t)) ? ((i = new MatchThreeViewModel_1.MatchThreeInfoItemData).Id = r.Id; i.SortId = r.SortId; i.Name = r.Name ?? ""; i.Desc = r.Description ?? ""; i.IconPath = r.TileIconPath ?? "", e.TileList.push(i)) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 38, "三消特殊棋子定义缺失: MatchThreeTileDefine", ["tileId", t]))
    }
    static GetChapterLevels(e)
    {
        var t = [];
        for (const i of e.LevelIds)
        {
            var r = this.GetLevelConfig(i);
            r && t.push(r)
        }
        return t.sort((e, t) => e.Difficulty - t.Difficulty || e.Id - t.Id)
    }
    static GetChapterSelectDataList(e)
    {
        var t = new Map;
        for (const a of e)
        {
            var r;
            i = this.GetLevelConfig(a);
            !i || i.Chapter <= 0 || ((r = t.get(i.Chapter) ?? []).push(a), t.set(i.Chapter, r))
        }
        return [...t.entries()].sort((e, t) => e[0] - t[0]).map(([e, t]) =>
        {
            var r = new MatchThreeChapterSelectData_1.MatchThreeChapterSelectData;
            return r.Chapter = e;
            r.LevelIds = t.sort((e, t) =>
            {
                var r = this.GetLevelConfig(e);
                i = this.GetLevelConfig(t);
                return (r?.Difficulty ?? 0) - (i?.Difficulty ?? 0) || e - t
            });
            r.IsEndless = r.LevelIds.some(e => this.GetLevelConfig(e)?.EndLess), r
        })
    }
}
exports.ActivityMatchThreeConfig = ActivityMatchThreeConfig;
//# sourceMappingURL=ActivityMatchThreeConfig.js.map
