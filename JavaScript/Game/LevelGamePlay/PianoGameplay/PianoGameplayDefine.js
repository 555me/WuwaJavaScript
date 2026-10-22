"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PianoQteBtnItem = exports.PIANO_GAMEPLAY_SPLITE_SCREEN_EVENT_NAME = exports.PIANO_GAMEPLAY_QTE_SUCCESS_EVENT_NAME = exports.PIANO_GAMEPLAY_RTPC_VALUE = exports.PIANO_GAMEPLAY_LERP_SPEED = exports.PIANO_GAMEPLAY_QTE_COUNT = exports.PIANO_GAMEPLAY_SETTING_DA_PATH = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer");
exports.PIANO_GAMEPLAY_SETTING_DA_PATH = "/Game/Aki/Data/Gameplay/PianoGameplay/DA_PianoGameplaySetting.DA_PianoGameplaySetting";
exports.PIANO_GAMEPLAY_QTE_COUNT = 3;
exports.PIANO_GAMEPLAY_LERP_SPEED = 5e-4;
exports.PIANO_GAMEPLAY_RTPC_VALUE = "level_3_8_piano_volume";
exports.PIANO_GAMEPLAY_QTE_SUCCESS_EVENT_NAME = "play_sfx_gp_pianist_qte";
exports.PIANO_GAMEPLAY_SPLITE_SCREEN_EVENT_NAME = "play_sfx_gp_pianist_scenewhoosh";
class PianoQteBtnItem
{
    constructor(e, t, s)
    {
        this.IcS = "";
        this.TcS = void 0;
        this.Jgi = !1;
        this.bPe = void 0;
        this.yct = e =>
        {
            "Success" !== e && "Fail" !== e || this.UiItem.SetUIActive(this.Jgi)
        };
        this.IcS = e;
        this.TcS = t;
        this.Jgi = s;
        this.TcS && this.TcS.SetUIActive(s);
        this.bPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.TcS);
        this.bPe.BindSequenceCloseEvent(this.yct)
    }
    get KeyName()
    {
        return this.IcS
    }
    get UiItem()
    {
        return this.TcS
    }
    get Visibility()
    {
        return this.Jgi
    }
    Dispose()
    {
        this.bPe?.Clear();
        this.bPe = void 0;
        this.TcS = void 0
    }
    SetVisibility(e; t = void 0)
    {
        this.Jgi = e;
        this.UiItem && (e ? (this.bPe?.PlayLevelSequenceByName("Start"); this.UiItem.SetUIActive(e)) : t ? "Success" === t ? (this.bPe?.PlayLevelSequenceByName("Success"), AudioSystem_1.AudioSystem.PostEvent(exports.PIANO_GAMEPLAY_QTE_SUCCESS_EVENT_NAME)) : this.bPe?.PlayLevelSequenceByName("Fail") : this.UiItem.SetUIActive(e))
    }
}
exports.PianoQteBtnItem = PianoQteBtnItem;
//# sourceMappingURL=PianoGameplayDefine.js.map
