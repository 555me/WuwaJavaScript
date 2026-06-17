"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingLevelGroupTab = void 0;
const UE = require("ue"),
    GolemCrackById_1 = require("../../../../../../Core/Define/ConfigQuery/GolemCrackById"),
    LocalStorage_1 = require("../../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ActivityControllerHolder_1 = require("../../../../Activity/ActivityControllerHolder"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GolemHackingGameDefine_1 = require("../../GolemHackingGameDefine");
class GolemHackingLevelGroupTab extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CurData = void 0, this.OnClickedCallback = void 0, this.NeedTick = !1, this
            .SequencePlayer = void 0, this.jYe = () => {
                this.OnClickedCallback && this.OnClickedCallback(this.CurData, this.GridIndex)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UITextureTransitionComponent],
            [4, UE.UIText],
            [5, UE.UIArtText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.jYe]
        ]
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    Refresh(e, i, t) {
        this.CurData = e, this.GetItem(0)
            ?.SetUIActive(t % 2 == 0), this.GetItem(1)
            ?.SetUIActive(t % 2 != 0);
        var t = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData(),
            [r, o, s] = t.GetGroupState(e.Group),
            a = (this.GetItem(10)
                ?.SetUIActive(t.CheckGroupRedDot(e.Group)), this.RefreshTexTransition(r), this.GetItem(7)
                ?.SetUIActive(2 === r), this.GetItem(8)
                ?.SetUIActive(0 === r), GolemCrackById_1.configGolemCrackById.GetConfig(e.LevelGroup[0]));
        this.GetText(4)
            ?.ShowTextNew(a.Title), this.GetArtText(5)
            ?.SetText("0" + (e.Group + 1)), this.GetText(6)
            ?.SetUIActive(1 === r), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6),
                "IntrusionProtocolActivity_LevelProgress", o, s), this.GetText(9)
            ?.SetUIActive(0 === r), 0 === r && ([a, o] = t.GetGroupLockTxt(e.Group), this.NeedTick = a, this
                .GetText(9)
                ?.SetText(o)), this.DoAnimLogic()
    }
    DoAnimLogic() {
        this.SequencePlayer?.IsPlayingSequence("P_Start") && this.SequencePlayer?.StopSequenceByKey("P_Glitch"),
            this.SequencePlayer?.IsPlayingSequence("P_Glitch") && this.SequencePlayer?.StopSequenceByKey(
                "P_Start"), this.CurData.Group === GolemHackingGameDefine_1
            .GOLEM_HACKING_BONUS_LEVEL_GROUP_ID && (LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.GolemHackingBonusLevelGroupPlayed) ?? !1 ? this.SequencePlayer
                ?.PlayOrReplaySequenceByName("P_Glitch") : (LocalStorage_1.LocalStorage.SetPlayer(
                        LocalStorageDefine_1.ELocalStoragePlayerKey.GolemHackingBonusLevelGroupPlayed, !0), this
                    .SequencePlayer?.PlayOrReplaySequenceByName("P_Start")))
    }
    async RefreshTexTransition(e) {
        let i = e;
        1 === e && this.CurData.Group === GolemHackingGameDefine_1.GOLEM_HACKING_BONUS_LEVEL_GROUP_ID && (i =
        3);
        var e = GolemHackingGameDefine_1.golemHackingTexResourceMap.get(i),
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e[0]),
            r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e[1]),
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e[2]);
        await this.SetTextureTransitionByPath(t, this.GetUiTextureTransitionComponent(3), 0), await this
            .SetTextureTransitionByPath(r, this.GetUiTextureTransitionComponent(3), 1), await this
            .SetTextureTransitionByPath(e, this.GetUiTextureTransitionComponent(3), 2)
    }
    OnTick() {
        var e, i, t;
        this.NeedTick && ([i, t] = (e = ActivityControllerHolder_1.ActivityControllerHolder
                .GolemHackingController.GetActivityData())
            .GetGroupLockTxt(this.CurData.Group), (this.NeedTick = i) ? this.GetText(9)
            ?.SetText(t) : (e.CheckIsUnlockWhenTimeUnlock(this.CurData.Group), this.Refresh(this.CurData, !
                1, this.GridIndex)))
    }
}
exports.GolemHackingLevelGroupTab = GolemHackingLevelGroupTab;
//# sourceMappingURL=GolemHackingLevelGroupTab.js.map
