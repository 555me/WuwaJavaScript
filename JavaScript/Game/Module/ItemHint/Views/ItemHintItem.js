"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemHintItem = exports.ItemHintItemBase = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
ItemController_1 = require("../../Item/ItemController");
LguiUtil_1 = require("../../Util/LguiUtil");
ListSliderControl_1 = require("./ListSliderControl");
AUDIO_EFFECT_RARE_LEVEL = 4;
AUDIO_HINT_CD_MS = 500;
class ItemHintItemBase extends ListSliderControl_1.SliderItem
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.ShiftData = void 0
    }
    SetShiftData(t)
    {
        this.ShiftData = t
    }
    async AsyncLoadUiResource()
    {
        this.Data = this.ShiftData?.(), await this.OnRefresh(this.Data)
    }
    async OnRefresh(t)
    {}
}
class ItemHintItem extends(exports.ItemHintItemBase = ItemHintItemBase)
{
    constructor()
    {
        super(...arguments);
        this.CurSequencePlayer = void 0;
        this.LevelSequencePlayer = void 0;
        this.zgi = void 0;
        this.K3t = t =>
        {
            "Start" === t ? this.FinishPlayStart() : "Move" === t ? this.FinishPlayHalfway() : "Close" === t && this.FinishPlayEnd()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [3, UE.UIText], [2, UE.UIText]]
    }
    OnStart()
    {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.LevelSequencePlayer.BindSequenceCloseEvent(this.K3t)
    }
    OnBeforeDestroy()
    {
        this.LevelSequencePlayer && (this.LevelSequencePlayer.Clear(); this.LevelSequencePlayer = void 0)
    }
    async AsyncLoadUiResource()
    {
        this.Data = this.ShiftData?.() ?? ModelManager_1.ModelManager.ItemHintModel.ShiftMainInterfaceData();
        const t = new CustomPromise_1.CustomPromise;
        this.SetItemIcon(this.GetTexture(0); this.Data.ItemId, void 0, () =>
        {
            t.SetResult(void 0)
        }), await t.Promise
    }
    InitData()
    {
        var t;
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.Data.ItemId);
        e && (t = e.Name, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t); t = this.Data.ItemCount; this.GetText(2).SetText(t.toString()); t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityByItemIdAndQuality(this.Data.ItemId, e.QualityId)) && (t = UE.Color.FromHex(t.TextColor); this.GetText(1).SetColor(t); this.GetText(3).SetColor(t); this.GetText(2).SetColor(t); this.zgi = e.QualityId);
        this.CurSequencePlayer = void 0
    }
    PlayStart()
    {
        this.LevelSequencePlayer.PlayLevelSequenceByName("Start");
        this.CurSequencePlayer = "Start";
        this.Zgi()
    }
    Zgi()
    {
        this.zgi && this.zgi >= AUDIO_EFFECT_RARE_LEVEL ? !ItemController_1.ItemController.LastItemHintAudioPlayedTime || Time_1.Time.Now - ItemController_1.ItemController.LastItemHintAudioPlayedTime > AUDIO_HINT_CD_MS || ItemController_1.ItemController.LastItemHintAudioLevel < 2 ? (AudioSystem_1.AudioSystem.PostEvent("play_ui_item_hint_in_list_rare"); ItemController_1.ItemController.LastItemHintAudioLevel = 2, Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[Item] 播放高品质物品提示音效"); ItemController_1.ItemController.LastItemHintAudioPlayedTime = Time_1.Time.Now) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[Item] 物品音效冷却中，不播放音效") : !ItemController_1.ItemController.LastItemHintAudioPlayedTime || Time_1.Time.Now - ItemController_1.ItemController.LastItemHintAudioPlayedTime > AUDIO_HINT_CD_MS ? (AudioSystem_1.AudioSystem.PostEvent("play_ui_item_hint_in_list_normal"); ItemController_1.ItemController.LastItemHintAudioLevel = 1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[Item] 播放普通品质物品提示音效"); ItemController_1.ItemController.LastItemHintAudioPlayedTime = Time_1.Time.Now) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[Item] 物品提示音效冷却中，跳过播放")
    }
    PlayHalfway()
    {
        this.LevelSequencePlayer.PlayLevelSequenceByName("Move");
        this.CurSequencePlayer = "Move"
    }
    PlayEnd()
    {
        this.LevelSequencePlayer.PlayLevelSequenceByName("Close");
        this.CurSequencePlayer = "Close"
    }
    OnActiveStatusChange(t)
    {
        this.CurSequencePlayer && (t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("ItemHint", 44, "[ItemHintItem]奖励列表重新可见时暂停条目动画", ["itemId";
this.Data?.ItemId], ["status";
this.Status], ["sequence";
this.CurSequencePlayer]); this.LevelSequencePlayer.PauseSequence()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("ItemHint", 44, "[ItemHintItem]奖励列表不可见时恢复条目动画", ["itemId";
this.Data?.ItemId], ["status";
this.Status], ["sequence";
this.CurSequencePlayer]); this.LevelSequencePlayer.ResumeSequence()))
    }
}
exports.ItemHintItem = ItemHintItem;
//# sourceMappingURL=ItemHintItem.js.map
