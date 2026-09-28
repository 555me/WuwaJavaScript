"use strict";

function CreateEmptySlotDisplayData()
{
    return {
        ConfigId: 0,
        SkinId: 0,
        Level: 0,
        Name: "",
        OnlineIndex: 0,
        PlayerId: 0,
        ThirdPartyOnlineId: "",
        CanUseSpecialTrialRole: !0,
        IsDead: !1,
        IsTrialRole: !1,
        IsSelf: !0,
        IsMultiContext: !1,
        IsThirdPartyVisible: !1
    }
}
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CreateEmptySlotDisplayData = exports.formationPositionToCameraRecord = exports.formationIndexSprites = exports.OTHER_ONLINE_INDEX_SPRITE = exports.SELF_ONLINE_INDEX_SPRITE = exports.GAMEPAD_DRAG_OFFSET_Z = exports.GAMEPAD_DRAG_OFFSET_X = exports.FORMATION_DRAG_START_MOVE_TIME_MS = exports.FORMATION_DRAG_START_SHOW_TIME_MS = exports.AUTO_CLOSE_FORMATION_MS = exports.DELAY_SHOW_LOADING_MS = exports.FORMATION_DEFAULT_NAME_TEXT_KEY = exports.FORMATION_MAX_SLOT_COUNT = void 0;
exports.FORMATION_MAX_SLOT_COUNT = 3;
exports.FORMATION_DEFAULT_NAME_TEXT_KEY = "PrefabTextItem_3608949261_Text";
exports.DELAY_SHOW_LOADING_MS = 500;
exports.AUTO_CLOSE_FORMATION_MS = 3e4;
exports.FORMATION_DRAG_START_SHOW_TIME_MS = 250;
exports.FORMATION_DRAG_START_MOVE_TIME_MS = 750;
exports.GAMEPAD_DRAG_OFFSET_X = 30;
exports.GAMEPAD_DRAG_OFFSET_Z = -50;
exports.SELF_ONLINE_INDEX_SPRITE = "SP_Online{0}PIcon_Self";
exports.OTHER_ONLINE_INDEX_SPRITE = "SP_Online{0}PIcon";
exports.formationIndexSprites = ["SP_TeamNum01", "SP_TeamNum02", "SP_TeamNum03", "SP_TeamNum04", "SP_TeamNum05", "SP_TeamNum06", "SP_TeamNum07", "SP_TeamNum08", "SP_TeamNum09", "SP_TeamNum10", "SP_TeamNum11", "SP_TeamNum12", "SP_TeamNum13", "SP_TeamNum14", "SP_TeamNum15", "SP_TeamNum16", "SP_TeamNum17", "SP_TeamNum18", "SP_TeamNum19", "SP_TeamNum20"];
exports.formationPositionToCameraRecord = {
    [1]: "Formation3DRole01",
    2: "Formation3DRole02",
    3: "Formation3DRole03"
};
exports.CreateEmptySlotDisplayData = CreateEmptySlotDisplayData;
//# sourceMappingURL=FormationDefine.js.map
