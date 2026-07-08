"use strict";

function getSeasonTimelineValue(e)
{
    switch (e)
    {
        case 0:
            return .25;
        case 1:
            return .5;
        case 2:
            return .75;
        default:
            return 0
    }
}

function getNextSeasonInLoop(e)
{
    switch (e)
    {
        case 0:
            return 1;
        case 1:
            return 2;
        case 2:
            return 3;
        default:
            return 0
    }
}

function formatSeason(e)
{
    switch (e)
    {
        case 0:
            return "春";
        case 1:
            return "夏";
        case 2:
            return "秋";
        case 3:
            return "冬";
        default:
            return `未知(${e})`
    }
}

function getSeasonAudioName(e)
{
    switch (e)
    {
        case 0:
            return "spring";
        case 1:
            return "summer";
        case 2:
            return "autumn";
        default:
            return "winter"
    }
}

function formatLoopPhase(e)
{
    switch (e)
    {
        case 0:
            return "Hold";
        case 1:
            return "Transition";
        default:
            return `未知(${e})`
    }
}

function formatDriverPhase(e)
{
    switch (e)
    {
        case 0:
            return "Idle";
        case 1:
            return "Looping";
        case 2:
            return "Switching";
        default:
            return `未知(${e})`
    }
}
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.formatDriverPhase = exports.formatLoopPhase = exports.getSeasonAudioName = exports.formatSeason = exports.getNextSeasonInLoop = exports.getSeasonTimelineValue = exports.SEASON_AUDIO_RTPC = exports.SEASON_AUDIO_STATE_GROUP = exports.SEASON_TIMELINE_PARAM_NAME = exports.SEASON_MPC_PATH = void 0;
exports.SEASON_MPC_PATH = "/Game/Aki/Render/Shaders/Scene/Interaction/MPC_SceneInteraction.MPC_SceneInteraction";
exports.SEASON_TIMELINE_PARAM_NAME = "SeasonTransitionTimeLine";
exports.SEASON_AUDIO_STATE_GROUP = "game_scene_season";
exports.SEASON_AUDIO_RTPC = "season_mpc_value";
exports.getSeasonTimelineValue = getSeasonTimelineValue;
exports.getNextSeasonInLoop = getNextSeasonInLoop;
exports.formatSeason = formatSeason;
exports.getSeasonAudioName = getSeasonAudioName;
exports.formatLoopPhase = formatLoopPhase;
exports.formatDriverPhase = formatDriverPhase;
//# sourceMappingURL=SeasonDefine.js.map
