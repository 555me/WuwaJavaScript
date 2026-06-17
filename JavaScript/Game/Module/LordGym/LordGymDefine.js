"use strict";
var ELordGymFilter;
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.NONE_FILTER_TYPE = exports.LordGymChallengeRecord = exports.THIRD5_VIES_PARAM = exports
    .THIRD_VIES_PARAM = exports.SECOND_VIES_PARAM = exports.FIRST_VIES_PARAM = exports.FIRST_ENTRANCE_ID = exports
    .SECOND_ENTRANCE_ID = exports.THIRD5_ENTRANCE_ID = exports.THIRD_ENTRANCE_ID = exports.ELordGymFilter = exports
    .LORD_GYM_THIRD_BOSS_ICON_PATH = exports.LORD_GYM_THIRD_AUDIO_LOAD = exports.LORD_GYM_THIRD_AUDIO_BOSS = exports
    .LORD_GYM_THIRD_AUDIO_START = exports.LORD_GYM_THIRD5_START_CAMERA_BLEND_NAME = exports
    .LORD_GYM_THIRD5_DIFFICULTY_SELECT_CAMERA_HANDLE = exports.LORD_GYM_THIRD5_BOSS_SELECT_CAMERA_HANDLE = exports
    .LORD_GYM_THIRD5_START_CAMERA_HANDLE = exports.LORD_GYM_THIRD5_SEQUENCE_PATH = exports
    .LORD_GYM_THIRD_SEQUENCE_PATH = exports.LORD_GYM_BOSS_SPRITE_PATH = exports.ROME_ICON_PATH = void 0, exports
    .ROME_ICON_PATH = "/Game/Aki/UI/UIResources/Common/Atlas/SP_ComRomeText_0{0}.SP_ComRomeText_0{1}", exports
    .LORD_GYM_BOSS_SPRITE_PATH =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity30/LordGym/SP_BossNum0{0}.SP_BossNum0{1}", exports
    .LORD_GYM_THIRD_SEQUENCE_PATH = "/Game/Aki/Sequence/LevelA_Seq/POI/03/P0038/P0038_Cam001.P0038_Cam001", exports
    .LORD_GYM_THIRD5_SEQUENCE_PATH = "/Game/Aki/Sequence/LevelA_Seq/POI/03/P0038/P0038_Cam001.P0038_Cam001", exports
    .LORD_GYM_THIRD5_START_CAMERA_HANDLE = "LordGymThird5StartCamera", exports
    .LORD_GYM_THIRD5_BOSS_SELECT_CAMERA_HANDLE = "LordGymThird5BossSelectView", exports
    .LORD_GYM_THIRD5_DIFFICULTY_SELECT_CAMERA_HANDLE = "LordGymThird5DifficultySelectView", exports
    .LORD_GYM_THIRD5_START_CAMERA_BLEND_NAME = "10015", exports.LORD_GYM_THIRD_AUDIO_START =
    "play_ui_daoguan_3_0_efx_start", exports.LORD_GYM_THIRD_AUDIO_BOSS = "play_ui_daoguan_3_1_efx_boss", exports
    .LORD_GYM_THIRD_AUDIO_LOAD = "play_ui_daoguan_3_0_loading_percent", exports.LORD_GYM_THIRD_BOSS_ICON_PATH =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity30/LordGym/SP_BossTogBgDecoration{0}.SP_BossTogBgDecoration{1}",
    function (e) {
        e[e.First = 1] = "First", e[e.Second = 3] = "Second", e[e.Third = 4] = "Third", e[e.Third5 = 5] = "Third5"
    }(ELordGymFilter = exports.ELordGymFilter || (exports.ELordGymFilter = {})), exports.THIRD_ENTRANCE_ID = 3924,
    exports.THIRD5_ENTRANCE_ID = 3925, exports.SECOND_ENTRANCE_ID = 3926, exports.FIRST_ENTRANCE_ID = 3927, exports
    .FIRST_VIES_PARAM = 200105, exports.SECOND_VIES_PARAM = 200102, exports.THIRD_VIES_PARAM = 200103, exports
    .THIRD5_VIES_PARAM = 200104;
class LordGymChallengeRecord {
    constructor() {
        this.Uc = new Map
    }
    GetLordChallengeRecord(e, o) {
        if (this.Uc.has(e)) return this.Uc.get(e)[o]
    }
}
exports.LordGymChallengeRecord = LordGymChallengeRecord, exports.NONE_FILTER_TYPE = 0;
//# sourceMappingURL=LordGymDefine.js.map
