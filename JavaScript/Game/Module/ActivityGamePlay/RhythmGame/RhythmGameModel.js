"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.RHYTHM_GAME_START_EVENT_NAME = exports.RHYTHM_GAME_END_TIP_NORMAL_EVENT_NAME = exports
    .RHYTHM_GAME_END_TIP_SSS_EVENT_NAME = exports.RHYTHM_GAME_FIREWORKS_EVENT_NAME = exports
    .RHYTHM_GAME_SPEED_DOWN_EVENT_NAME = exports.RHYTHM_GAME_SPEED_UP_EVENT_NAME = exports
    .RHYTHM_GAME_FEVER_END_EVENT_NAME = exports.RHYTHM_GAME_FEVER_LOOP_EVENT_NAME = exports
    .RHYTHM_GAME_FLICK_EVENT_NAME = exports.RHYTHM_GAME_LINE_HIT_EVENT_NAME = exports.RHYTHM_GAME_LINE_HOLD_EVENT_NAME =
    exports.RHYTHM_GAME_LINE_EVENT_NAME = exports.RHYTHM_GAME_HIT_EVENT_NAME = exports.RHYTHM_GAME_START_TRAIL_EFFECT =
    exports.RHYTHM_GAME_FIREWORKS_EFFECT = exports.RHYTHM_GAME_SPARKS_LINE_EFFECT = exports.RHYTHM_GAME_START_EFFECT =
    exports.rhythmGameFeverEffect = exports.rhythmGameHighSpeedEffect = exports.rhythmGameLockIconEffect = exports
    .rhythmGameHitResultExternalEffect = exports.rhythmGameHitResultEffect = exports
    .RHYTHM_GAME_TUNNEL_LINE_HIT_EFFECT = exports.rhythmGameHitResultTexture = exports.RhythmGameModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem");
class RhythmGameModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.ForceTargetActor = void 0, this.CurSplineComponent = void 0, this
            .SplineLocation = Vector_1.Vector.Create(), this.RhythmGameConfig = void 0, this.OnRoadMode = !1,
            this.tvC = 0, this.FeverCeiling = 0, this.ivC = []
    }
    get CurSpeedLevelConfigIndex() {
        return this.tvC
    }
    set CurSpeedLevelConfigIndex(e) {
        this.tvC !== e && (this.tvC = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnRhythmGameSpeedLevelConfigIndexChanged, e))
    }
    JV() {
        this.ForceTargetActor = void 0, this.CurSplineComponent = void 0, this.RhythmGameConfig = void 0
    }
    OnLeaveLevel() {
        return this.JV(), !0
    }
    OnChangeMode() {
        return this.JV(), !0
    }
    GetCurrentSpeedLevelConfig() {
        return this.RhythmGameConfig.SpeedLevelConfig.Get(this.CurSpeedLevelConfigIndex)
    }
    GetSpeedLevelConfigByIndex(e) {
        if (!(e < 0)) return this.RhythmGameConfig.SpeedLevelConfig.Get(e)
    }
    GetScoreMultiplierByLevel(e) {
        return this.ivC[e] ?? 1
    }
    InitializeScoreMultipliers() {
        var e = this.RhythmGameConfig?.Config;
        e ? (e = e.HiddenScore, this.ivC = e ? [e.Level1ScoreMultiplier, e.Level2ScoreMultiplier, e
            .Level3ScoreMultiplier, e.Level4ScoreMultiplier, e.Level5ScoreMultiplier
        ] : [1, 1, 1, 1, 1]) : this.ivC = [1, 1, 1, 1, 1]
    }
}
exports.RhythmGameModel = RhythmGameModel, exports.rhythmGameHitResultTexture = {
        [0]: "T_RhythmGamePerfect",
        1: "T_RhythmGameGreat",
        2: "T_RhythmGameGood",
        3: "T_RhythmGameBad",
        4: "T_RhythmGameMiss",
        5: ""
    }, exports.RHYTHM_GAME_TUNNEL_LINE_HIT_EFFECT =
    "/Game/Aki/Effect/DataAsset/Niagara/Scene/3_2/3_2YinYou/DA_FX_Yinyou_Rectangle_Sparks_02.DA_FX_Yinyou_Rectangle_Sparks_02";
const rhythmGameHitEffectPath = {
        IconBurstSparks01: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Icon_Burst_Sparks_01.DA_Fx_Group_Yinyou_Icon_Burst_Sparks_01",
        IconBurstSparks02: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Icon_Burst_Sparks_02.DA_Fx_Group_Yinyou_Icon_Burst_Sparks_02",
        IconBurstSparks03: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Icon_Burst_Sparks_03.DA_Fx_Group_Yinyou_Icon_Burst_Sparks_03",
        IconCylind: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Icon_Cylind.DA_Fx_Group_Yinyou_Icon_Cylind",
        IconCylindB: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Icon_Cylind_B.DA_Fx_Group_Yinyou_Icon_Cylind_B",
        IconCylindW: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Icon_Cylind_W.DA_Fx_Group_Yinyou_Icon_Cylind_W",
        RectangleSparks: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Rectangle_Sparks_01.DA_Fx_Group_Yinyou_Rectangle_Sparks_01",
        ChuanYue: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_SYinyou_ChuanYue_02.DA_Fx_Group_SYinyou_ChuanYue_02",
        BurstSparksG: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Burst_Sparks_G.DA_Fx_Group_Yinyou_Burst_Sparks_G",
        BurstSparksB: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Burst_Sparks_B.DA_Fx_Group_Yinyou_Burst_Sparks_B",
        BurstSparksW: "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Burst_Sparks_W.DA_Fx_Group_Yinyou_Burst_Sparks_W"
    },
    effectGroupA = [rhythmGameHitEffectPath.IconBurstSparks02, rhythmGameHitEffectPath.IconCylind],
    effectGroupB = [rhythmGameHitEffectPath.IconBurstSparks01, rhythmGameHitEffectPath.IconCylindB],
    effectGroupC = [rhythmGameHitEffectPath.IconBurstSparks03, rhythmGameHitEffectPath.IconCylindW],
    effectGroupLine = [rhythmGameHitEffectPath.RectangleSparks],
    effectGroupHit = [rhythmGameHitEffectPath.ChuanYue];
exports.rhythmGameHitResultEffect = {
        [0]: [],
        1: effectGroupA,
        2: effectGroupB,
        3: effectGroupC,
        4: effectGroupC,
        5: effectGroupC,
        6: effectGroupC,
        7: [],
        8: [],
        9: effectGroupLine,
        10: effectGroupLine,
        11: effectGroupHit,
        12: [],
        13: []
    }, exports.rhythmGameHitResultExternalEffect = {
        [0]: "",
        1: rhythmGameHitEffectPath.BurstSparksG,
        2: rhythmGameHitEffectPath.BurstSparksB,
        3: rhythmGameHitEffectPath.BurstSparksW,
        4: rhythmGameHitEffectPath.BurstSparksW,
        5: rhythmGameHitEffectPath.BurstSparksW,
        6: rhythmGameHitEffectPath.BurstSparksW,
        7: "",
        8: "",
        9: "",
        10: "",
        11: "",
        12: "",
        13: ""
    }, exports.rhythmGameLockIconEffect = [
        "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Suoding_01.DA_Fx_Group_Yinyou_Suoding_01",
        "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Suoding_02.DA_Fx_Group_Yinyou_Suoding_02",
        "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Suoding_03.DA_Fx_Group_Yinyou_Suoding_03"
    ], exports.rhythmGameHighSpeedEffect = [
        "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_LineScreen.DA_Fx_Group_Yinyou_LineScreen"
    ], exports.rhythmGameFeverEffect = [
        "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Yinyou_Screen.DA_Fx_Group_Yinyou_Screen",
        "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_SpeedLine.DA_Fx_Group_SpeedLine"
    ], exports.RHYTHM_GAME_START_EFFECT =
    "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Start.DA_Fx_Group_Start", exports
    .RHYTHM_GAME_SPARKS_LINE_EFFECT =
    "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_SparkLine.DA_Fx_Group_SparkLine", exports
    .RHYTHM_GAME_FIREWORKS_EFFECT =
    "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_Sparks.DA_Fx_Group_Sparks", exports
    .RHYTHM_GAME_START_TRAIL_EFFECT =
    "/Game/Aki/Effect/EffectGroup/Scenes/3_2/3_2YinYou/DA_Fx_Group_StartTrail.DA_Fx_Group_StartTrail", exports
    .RHYTHM_GAME_HIT_EVENT_NAME = "play_ui_rhythmship_gamenote_normal", exports.RHYTHM_GAME_LINE_EVENT_NAME =
    "play_ui_rhythmship_gamenote_line", exports.RHYTHM_GAME_LINE_HOLD_EVENT_NAME =
    "play_ui_rhythmship_gamenote_line_loop", exports.RHYTHM_GAME_LINE_HIT_EVENT_NAME =
    "play_ui_rhythmship_gamenote_air", exports.RHYTHM_GAME_FLICK_EVENT_NAME = "play_ui_rhythmship_gamenote_spin",
    exports.RHYTHM_GAME_FEVER_LOOP_EVENT_NAME = "play_ui_rhythmship_gamefever_start_loop", exports
    .RHYTHM_GAME_FEVER_END_EVENT_NAME = "play_ui_rhythmship_gamefever_end", exports.RHYTHM_GAME_SPEED_UP_EVENT_NAME =
    "play_ui_rhythmship_gamespeedlevel_up", exports.RHYTHM_GAME_SPEED_DOWN_EVENT_NAME =
    "play_ui_rhythmship_gamespeedlevel_down", exports.RHYTHM_GAME_FIREWORKS_EVENT_NAME =
    "play_ui_rhythmship_gamefirework", exports.RHYTHM_GAME_END_TIP_SSS_EVENT_NAME = "play_ui_rhythmship_success_sss",
    exports.RHYTHM_GAME_END_TIP_NORMAL_EVENT_NAME = "play_ui_rhythmship_success_normal", exports
    .RHYTHM_GAME_START_EVENT_NAME = "play_ui_rhythmship_gameship_start";
//# sourceMappingURL=RhythmGameModel.js.map
