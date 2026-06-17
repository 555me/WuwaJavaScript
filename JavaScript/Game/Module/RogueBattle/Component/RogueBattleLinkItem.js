"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleLinkItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RogueBattleLinkItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.OnClickCallBack = void 0, this.rV_ = () => {
            this.OnClickCallBack?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.rV_]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    LLu() {
        for (const e of ModelManager_1.ModelManager.RogueBattleModel.GetAllOwnedRoleBondData())
            if (ModelManager_1.ModelManager.RogueBattleModel.IsBondLinkCanActivate(e.v9n)) return !0;
        return !1
    }
    RefreshLinkInfo(e) {
        var t, i, e = ModelManager_1.ModelManager.RogueBattleModel?.GetFormationDataByIndex(e);
        e && (0 === (e = e.On1) ? (i = (t = this.LLu()) ? "RogueRes_LinkActHint_Desc" :
                "RogueBattle_TeamEdit_LinkLock", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i),
                i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_TeamRoleSkillNone"),
                this.SetTextureShowUntilLoaded(i, this.GetTexture(2)), this.GetItem(3)
                .SetUIActive(t), this.GetItem(4)
                .SetUIActive(t), t ? "Loop" === this.SPe.GetCurrentSequence() ? this.SPe
                .ReplaySequenceByKey("Loop") : (this.SPe.StopPlayingSequence(!1, !0), this.SPe
                    .PlayLevelSequenceByName("Loop")) : this.SPe?.StopSequenceByKey("Loop", !1, !0)) : (i =
                ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBond(e), this
                .SetTextureShowUntilLoaded(i.Icon, this.GetTexture(2)), LguiUtil_1.LguiUtil.SetLocalTextNew(
                    this.GetText(1), "RogueBattle_TeamEdit_LinkUnlock", ConfigManager_1.ConfigManager
                    .TextConfig.GetMultiText(i.Name)), this.GetItem(3)
                .SetUIActive(!0), this.GetItem(4)
                .SetUIActive(!0), this.SPe?.StopSequenceByKey("Loop", !1, !0)), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.RogueTeamEditViewLinkBtnRefresh, 0 !== e))
    }
}
exports.RogueBattleLinkItem = RogueBattleLinkItem;
//# sourceMappingURL=RogueBattleLinkItem.js.map
