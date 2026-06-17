"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsLevelInfoItem = void 0;
const UE = require("ue"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SPRITE_STATE_EASY =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity27/Survivor/Level1/SP_SurvivorLvItemBlur.SP_SurvivorLvItemBlur",
    SPRITE_STATE_NORMAL =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity27/Survivor/Level1/SP_SurvivorLvItemPurple.SP_SurvivorLvItemPurple",
    SPRITE_STATE_CHALLENGE =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity27/Survivor/Level1/SP_SurvivorLvItemRed.SP_SurvivorLvItemRed",
    SPRITE_STATE_ICON_LOCK =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity27/Survivor/Level1/SP_IconSurvivorLvItemLock.SP_IconSurvivorLvItemLock",
    SPRITE_STATE_ICON_NORMAL =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity27/Survivor/Level1/SP_IconSurvivorLvItemLv.SP_IconSurvivorLvItemLv",
    SPRITE_STATE_ICON_ENDLESS =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity27/Survivor/Level1/SP_IconSurvivorLvItemBoss.SP_IconSurvivorLvItemBoss",
    INFO_FINISHED = "SurvivorsLevelSelection_CustomsClearanceTips",
    INFO_ENDLESS_OPEN = "SurvivorsLevelSelection_EndlessTips",
    INFO_WAVE = "SurvivorsLevelSelection_ProgressTips",
    INFO_LOCK_TIME = "SurvivorsLevelSelection_UnlockTimeTips",
    INFO_KILL_COUNT = "SurvivorsLevelSelection_KillNumberTips";
class SurvivorsLevelInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.LevelInfo = void 0, this.LevelSequencePlayer = void 0, this.Wbm = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText]
        ]
    }
    OnStart() {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this
            .GetItem(7)
            .SetUIActive(!1)
    }
    Refresh(e, i, t) {
        this.LevelInfo = e;
        var r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsLevel(e.LevelId);
        r && (e.IsEndlessMode ? this.RGd(r) : this.LGd(r), e = t < 10 ? "0" + t : t.toString(), this.GetText(6)
            .SetText(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), r.Name), this.wGd(r))
    }
    RGd(e) {
        var i = this.LevelInfo.Info,
            t = (this.Wbm = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData
                .GetLevelTimeUnlockState(this.LevelInfo.LevelId), ModelManager_1.ModelManager
                .SurvivorsRogueModel.ActivityData.GetLevelUnlockState(this.LevelInfo.LevelId, !0)),
            r = 0 < i.vDd,
            s = this.GetSprite(1),
            v = this.GetItem(3),
            _ = this.GetItem(4);
        if (v.SetUIActive(t && r), _.SetUIActive(!1), t) {
            let e = "";
            v = [];
            r ? (e = INFO_KILL_COUNT, v.push(i.vDd.toString())) : e = INFO_ENDLESS_OPEN, LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(5), e, ...v)
        } else this.wke();
        this.SetSpriteByPath(t ? SPRITE_STATE_ICON_ENDLESS : SPRITE_STATE_ICON_LOCK, s, !1)
    }
    LGd(e) {
        var i = this.LevelInfo.Info,
            t = (this.Wbm = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData
                .GetLevelTimeUnlockState(this.LevelInfo.LevelId), ModelManager_1.ModelManager
                .SurvivorsRogueModel.ActivityData.GetLevelUnlockState(this.LevelInfo.LevelId, !1)),
            r = i.CM_,
            s = this.GetSprite(1),
            v = this.GetItem(3),
            _ = this.GetItem(4);
        if (v.SetUIActive(!1), _.SetUIActive(t && r), t) {
            let e = "";
            v = [];
            r ? e = INFO_FINISHED : (_ = ConfigManager_1.ConfigManager.SurvivorsRogueConfig
                .GetMaxWaveNumByLevelId(this.LevelInfo.LevelId), e = INFO_WAVE, v.push(i.AEs.toString()), v
                .push(_.toString())), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e, ...v)
        } else this.wke();
        this.SetSpriteByPath(t ? SPRITE_STATE_ICON_NORMAL : SPRITE_STATE_ICON_LOCK, s, !1)
    }
    wGd(e) {
        let i = SPRITE_STATE_EASY;
        switch (e.Diff) {
            case 0:
                i = SPRITE_STATE_EASY;
                break;
            case 1:
                i = SPRITE_STATE_NORMAL;
                break;
            case 2:
                i = SPRITE_STATE_CHALLENGE
        }
        this.SetSpriteByPath(i, this.GetSprite(0), !1)
    }
    wke(e = !0) {
        var i = this.LevelInfo.LevelId,
            i = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData.GetLevelUnlockRemainTime(i);
        i ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), INFO_LOCK_TIME, i) : e && (i =
            LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(this.LevelInfo.Info.XBd) ??
            "", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i))
    }
    SetSaveFile(e) {
        e.LevelId === this.LevelInfo.LevelId ? (this.GetItem(7)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8),
                    "SurvivorsExitPopup_Text", e.Batch, e.MaxBatch)) : this.GetItem(7)
            .SetUIActive(!1)
    }
    OnTick(e) {
        !this.LevelInfo || this.Wbm || this.wke(!1)
    }
    PlaySequenceByName(e) {
        this.LevelSequencePlayer.PlayLevelSequenceByName(e, !0)
    }
    GetKey(e, i) {
        return e.LevelId
    }
}
exports.SurvivorsLevelInfoItem = SurvivorsLevelInfoItem;
//# sourceMappingURL=SurvivorsLevelInfoItem.js.map
