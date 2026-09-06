"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.IsSplashed = exports.GetComponentRes = exports.GetPieceRes = exports.MatchShapePriority = exports.NormalPieceTypes = exports.MatchThreeGameplayContext = exports.ValidMove = exports.GridPosition = exports.ScoreComment = exports.EliminateRule = exports.MatchThreeSpecialTileId = exports.CHAIN_SPREAD_DISTANCE = exports.COMPONENT_PARAM_HOURGLASS_GAIN_TURNS = exports.COMPONENT_PARAM_CHARGER_GAIN_ENERGY = exports.COMPONENT_PARAM_CHAIN_LIVES = exports.COMPONENT_PARAM_HEALTH_COUNT = exports.COMPONENT_PARAM_BOMB_COLS = exports.COMPONENT_PARAM_BOMB_ROWS = exports.ALLURE_ULTIMATE_RECOLOR_STEP_MS = exports.TRAIL_ARRIVE_STEP_DELAY_MS = exports.TRAIL_LAUNCH_STEP_DELAY_MS = exports.TRAIL_SPEED_PX_PER_SEC = exports.AUDIO_TILE_ADD = exports.AUDIO_BOOM_CROSS = exports.AUDIO_REFRESH = exports.AUDIO_PLAY_GRADE_4 = exports.AUDIO_PLAY_GRADE_3 = exports.AUDIO_PLAY_GRADE_2 = exports.AUDIO_PLAY_GRADE_1 = exports.AUDIO_MOVE_FAIL = exports.AUDIO_MOVE_SUCCESS = exports.RESHUFFLE_TIPS_TEXT_ID = exports.RESTART_CLEAN_WAVE_DELAY_MS = exports.CROSS_CLEAR_STEP_DELAY_MS = exports.CELL_GAP_Y = exports.CELL_GAP_X = exports.COLS = exports.ROWS = void 0;
exports.ROWS = 7;
exports.COLS = 8;
exports.CELL_GAP_X = 5;
exports.CELL_GAP_Y = 3;
exports.CROSS_CLEAR_STEP_DELAY_MS = 55;
exports.RESTART_CLEAN_WAVE_DELAY_MS = 20;
exports.RESHUFFLE_TIPS_TEXT_ID = "MatchThree_ReshuffleTips";
exports.AUDIO_MOVE_SUCCESS = "play_ui_match3game_game_move_success";
exports.AUDIO_MOVE_FAIL = "play_ui_match3game_game_move_fail";
exports.AUDIO_PLAY_GRADE_1 = "play_ui_match3game_game_playgrade_1";
exports.AUDIO_PLAY_GRADE_2 = "play_ui_match3game_game_playgrade_2";
exports.AUDIO_PLAY_GRADE_3 = "play_ui_match3game_game_playgrade_3";
exports.AUDIO_PLAY_GRADE_4 = "play_ui_match3game_game_playgrade_4";
exports.AUDIO_REFRESH = "play_ui_match3game_game_refresh";
exports.AUDIO_BOOM_CROSS = "play_ui_match3game_game_boom_cross";
exports.AUDIO_TILE_ADD = "play_ui_match3game_game_tile_add";
exports.TRAIL_SPEED_PX_PER_SEC = 2500;
exports.TRAIL_LAUNCH_STEP_DELAY_MS = 40;
exports.TRAIL_ARRIVE_STEP_DELAY_MS = 40;
exports.ALLURE_ULTIMATE_RECOLOR_STEP_MS = 20;
exports.COMPONENT_PARAM_BOMB_ROWS = 0;
exports.COMPONENT_PARAM_BOMB_COLS = 1;
exports.COMPONENT_PARAM_HEALTH_COUNT = 0;
exports.COMPONENT_PARAM_CHAIN_LIVES = 0;
exports.COMPONENT_PARAM_CHARGER_GAIN_ENERGY = 0;
exports.COMPONENT_PARAM_HOURGLASS_GAIN_TURNS = 0;
exports.CHAIN_SPREAD_DISTANCE = 3;
exports.MatchThreeSpecialTileId = {
    Bomb: 1001,
    Cross: 1002,
    Allure: 1003,
    Chain: 1004,
    Ultimate: 2001,
    Ice: 2002,
    Charger: 2003,
    Hourglass: 2004
};
class EliminateRule
{
    constructor(e, t, s, r, o, p)
    {
        this.Shape = e;
        this.MatchDir = t;
        this.SpawnType = s;
        this.SpawnExtraComponents = r;
        this.PieceEnergy = o;
        this.PieceScore = p
    }
}
exports.EliminateRule = EliminateRule;
class ScoreComment
{
    constructor(e, t, s, r)
    {
        this.Count = e;
        this.Color1 = t;
        this.Color2 = s;
        this.Icon = r
    }
}
exports.ScoreComment = ScoreComment;
class GridPosition
{
    constructor(e, t)
    {
        this.Row = e;
        this.Col = t
    }
}
exports.GridPosition = GridPosition;
class ValidMove
{
    constructor(e, t)
    {
        this.A = e;
        this.B = t
    }
}
exports.ValidMove = ValidMove;
class MatchThreeGameplayContext
{
    constructor(e, t; s = 0; r = !1)
    {
        this.LevelId = e;
        this.TraceId = t;
        this.RoleId = s;
        this.IsGm = r
    }
}

function GetPieceRes(e)
{
    switch (e)
    {
        case 1:
            return ["UiItem_TileUltimate", "SP_IconTileUltimate"];
        case 2:
            return ["UiItem_TileSandglass", "SP_IconTileSandglass"];
        case 3:
            return ["UiItem_TileAbsorb", "SP_IconTileAbsorb"];
        case 4:
            return ["UiItem_TileIce", "SP_IconIce"];
        case 5:
            return ["UiItem_TileNor", "SP_IconTile1"];
        case 6:
            return ["UiItem_TileNor", "SP_IconTile2"];
        case 7:
            return ["UiItem_TileNor", "SP_IconTile3"];
        case 8:
            return ["UiItem_TileNor", "SP_IconTile4"];
        case 9:
            return ["UiItem_TileNor", "SP_IconTile5"];
        default:
            return ["UiItem_TileNor", void 0]
    }
}

function GetComponentRes(e)
{
    switch (e)
    {
        case 3:
            return ["UiItem_ItemArrowX", 3];
        case 9:
            return ["UiItem_ItemArrowCross", 3];
        case 13:
            return ["UiItem_ItemSkillChain", 2];
        default:
            return [void 0, 3]
    }
}

function IsSplashed(e)
{
    return 2 === e || 4 === e
}
exports.MatchThreeGameplayContext = MatchThreeGameplayContext;
exports.NormalPieceTypes = new Set([5, 6, 7, 8, 9]);
exports.MatchShapePriority = [3, 4, 5, 2, 1];
exports.GetPieceRes = GetPieceRes;
exports.GetComponentRes = GetComponentRes;
exports.IsSplashed = IsSplashed;
//# sourceMappingURL=MatchThreeGameplayDefine.js.map
